import { useState } from 'react';
import api from '../../api/api';

const EditUserForm = ({ user, onCancel, onSave }) => {
  const [formData, setFormData] = useState({
    fullName: user.fullName,
    email: user.email,
    phone: user.phone
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Calls UserController.update()
      await api.put(`/users/${user.userId}`, formData);
      alert('User updated successfully!');
      onSave(); // Refresh the list
    } catch (error) {
      alert('Error updating user.');
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-lg w-96">
        <h3 className="text-xl font-bold mb-4">Edit User</h3>
        <input 
          className="border p-2 w-full mb-3"
          value={formData.fullName}
          onChange={(e) => setFormData({...formData, fullName: e.target.value})}
          placeholder="Full Name"
        />
        <input 
          className="border p-2 w-full mb-3"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          placeholder="Email"
        />
        <input 
          className="border p-2 w-full mb-3"
          value={formData.phone}
          onChange={(e) => setFormData({...formData, phone: e.target.value})}
          placeholder="Phone"
        />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onCancel} className="bg-gray-400 text-white px-4 py-2 rounded">Cancel</button>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
        </div>
      </form>
    </div>
  );
};

export default EditUserForm;