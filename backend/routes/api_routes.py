from flask import Blueprint, request, jsonify
from models.data_manager import DataManager

api = Blueprint('api', __name__)

data_manager = None

def init_data_manager(dm: DataManager):
    global data_manager
    data_manager = dm

@api.route('/<module>', methods=['GET'])
def get_all(module):
    try:
        records = data_manager.get_all(module)
        return jsonify(records), 200
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@api.route('/<module>/<int:record_id>', methods=['GET'])
def get_by_id(module, record_id):
    try:
        record = data_manager.get_by_id(module, record_id)
        if record is None:
            return jsonify({'error': 'Record not found'}), 404
        return jsonify(record), 200
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@api.route('/<module>', methods=['POST'])
def add_record(module):
    try:
        data = request.json
        new_record = data_manager.add(module, data)
        return jsonify(new_record), 201
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@api.route('/<module>/<int:record_id>', methods=['PUT'])
def update_record(module, record_id):
    try:
        data = request.json
        updated_record = data_manager.update(module, record_id, data)
        if updated_record is None:
            return jsonify({'error': 'Record not found'}), 404
        return jsonify(updated_record), 200
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@api.route('/<module>/<int:record_id>', methods=['DELETE'])
def delete_record(module, record_id):
    try:
        success = data_manager.delete(module, record_id)
        if not success:
            return jsonify({'error': 'Record not found'}), 404
        return jsonify({'message': 'Record deleted successfully'}), 200
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500
