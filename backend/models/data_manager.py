import pandas as pd
import os
import json
from typing import Dict, List, Any

class DataManager:
    def __init__(self, data_dir: str = 'data'):
        self.data_dir = data_dir
        self.dataframes: Dict[str, pd.DataFrame] = {}
        self._ensure_data_dir()

    def _ensure_data_dir(self):
        if not os.path.exists(self.data_dir):
            os.makedirs(self.data_dir)

    def _get_file_path(self, module: str) -> str:
        return os.path.join(self.data_dir, f'{module}.csv')

    def load_module(self, module: str, columns: List[str]) -> pd.DataFrame:
        file_path = self._get_file_path(module)

        if os.path.exists(file_path):
            print("Loading:", file_path)

            df = pd.read_csv(file_path)
        else:
            df = pd.DataFrame(columns=columns)
            df.to_csv(file_path, index=False)

        self.dataframes[module] = df
        return df

    def get_all(self, module: str) -> List[Dict[str, Any]]:
        if module not in self.dataframes:
            raise ValueError(f"Module {module} not loaded")

        return self.dataframes[module].to_dict('records')

    def get_by_id(self, module: str, record_id: int) -> Dict[str, Any]:
        if module not in self.dataframes:
            raise ValueError(f"Module {module} not loaded")

        df = self.dataframes[module]
        record = df[df['id'] == record_id]

        if record.empty:
            return None

        return record.iloc[0].to_dict()

    def add(self, module: str, data: Dict[str, Any]) -> Dict[str, Any]:
        if module not in self.dataframes:
            raise ValueError(f"Module {module} not loaded")

        df = self.dataframes[module]

        if df.empty:
            new_id = 1
        else:
            new_id = int(df['id'].max()) + 1

        data['id'] = new_id

        new_row = pd.DataFrame([data])
        self.dataframes[module] = pd.concat([df, new_row], ignore_index=True)

        self._save_module(module)

        return data

    def update(self, module: str, record_id: int, data: Dict[str, Any]) -> Dict[str, Any]:
        if module not in self.dataframes:
            raise ValueError(f"Module {module} not loaded")

        df = self.dataframes[module]
        idx = df[df['id'] == record_id].index

        if len(idx) == 0:
            return None

        data['id'] = record_id

        for key, value in data.items():
            if key in df.columns:
                df.loc[idx, key] = value

        self._save_module(module)

        return data

    def delete(self, module: str, record_id: int) -> bool:
        if module not in self.dataframes:
            raise ValueError(f"Module {module} not loaded")

        df = self.dataframes[module]
        initial_len = len(df)

        self.dataframes[module] = df[df['id'] != record_id]

        self._save_module(module)

        return len(self.dataframes[module]) < initial_len

    def _save_module(self, module: str):
        if module not in self.dataframes:
            raise ValueError(f"Module {module} not loaded")

        file_path = self._get_file_path(module)
        self.dataframes[module].to_csv(file_path, index=False)
