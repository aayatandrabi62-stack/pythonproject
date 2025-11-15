from flask import Flask
from flask_cors import CORS
from models.data_manager import DataManager
from models.schemas import MODULE_SCHEMAS
from routes.api_routes import api, init_data_manager

app = Flask(__name__)
CORS(app)

data_manager = DataManager('data')

for module, columns in MODULE_SCHEMAS.items():
    data_manager.load_module(module, columns)

init_data_manager(data_manager)

app.register_blueprint(api, url_prefix='/api')

@app.route('/')
def home():
    return {'message': 'University Database Management System API', 'status': 'running'}

if __name__ == '__main__':
    app.run(debug=True, port=5000)
