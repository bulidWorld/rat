// API服务文件

const API_BASE_URL = '/api';

// 获取所有需求
export const fetchRequirements = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/requirements`);
    if (!response.ok) {
      throw new Error('Failed to fetch requirements');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching requirements:', error);
    throw error;
  }
};

// 获取单个需求
export const fetchRequirement = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/requirements/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch requirement');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching requirement:', error);
    throw error;
  }
};

// 创建需求
export const createRequirement = async (requirementData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/requirements`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requirementData),
    });
    if (!response.ok) {
      throw new Error('Failed to create requirement');
    }
    return await response.json();
  } catch (error) {
    console.error('Error creating requirement:', error);
    throw error;
  }
};

// 更新需求
export const updateRequirement = async (id, requirementData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/requirements/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requirementData),
    });
    if (!response.ok) {
      throw new Error('Failed to update requirement');
    }
    return await response.json();
  } catch (error) {
    console.error('Error updating requirement:', error);
    throw error;
  }
};

// 更新需求状态
export const updateRequirementStatus = async (id, status) => {
  try {
    const response = await fetch(`${API_BASE_URL}/requirements/${id}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    });
    if (!response.ok) {
      throw new Error('Failed to update requirement status');
    }
    return await response.json();
  } catch (error) {
    console.error('Error updating requirement status:', error);
    throw error;
  }
};

// 删除需求
export const deleteRequirement = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/requirements/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete requirement');
    }
    return await response.json();
  } catch (error) {
    console.error('Error deleting requirement:', error);
    throw error;
  }
};