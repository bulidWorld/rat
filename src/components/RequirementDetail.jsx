import { useState } from 'react';
import { updateRequirementStatus, deleteRequirement } from '../services/api';

const RequirementDetail = ({ requirement, onClose, onEdit, onDelete, onStatusUpdated }) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateError, setUpdateError] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  // 处理状态更新
  const handleStatusChange = async (newStatus) => {
    if (newStatus === requirement.status) return;

    try {
      setIsUpdating(true);
      setUpdateError(null);
      const updatedRequirement = await updateRequirementStatus(requirement.id, newStatus);
      onStatusUpdated(updatedRequirement);
    } catch (error) {
      setUpdateError('更新状态失败，请稍后重试。');
      console.error('Error updating status:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  // 处理删除
  const handleDelete = async () => {
    if (!window.confirm('确定要删除这个需求吗？此操作无法撤销。')) {
      return;
    }

    try {
      setIsDeleting(true);
      setDeleteError(null);
      await deleteRequirement(requirement.id);
      onDelete(requirement.id);
      onClose();
    } catch (error) {
      setDeleteError('删除需求失败，请稍后重试。');
      console.error('Error deleting requirement:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  // 获取状态显示文本
  const getStatusText = (status) => {
    const statusMap = {
      pending: '待评审',
      approved: '已通过',
      rejected: '已拒绝'
    };
    return statusMap[status] || status;
  };

  // 获取状态样式类名
  const getStatusClass = (status) => {
    const statusMap = {
      pending: 'badge-pending',
      approved: 'badge-approved',
      rejected: 'badge-rejected'
    };
    return statusMap[status] || '';
  };

  // 获取优先级显示样式
  const getPriorityClass = (priority) => {
    if (priority <= 3) return 'priority-high';
    if (priority <= 7) return 'priority-medium';
    return 'priority-low';
  };

  // 格式化日期
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1E293B] rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-white">需求详情</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-300">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path>
              </svg>
            </button>
          </div>

          <div className="space-y-4">
            {updateError && <div className="error-message">{updateError}</div>}
            {deleteError && <div className="error-message">{deleteError}</div>}

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">需求标题</label>
              <p className="text-white">{requirement.title}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">需求描述</label>
              <p className="text-gray-300 whitespace-pre-wrap">{requirement.description}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">需求来源</label>
              <p className="text-gray-300">{requirement.source}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">需求价值描述</label>
              <p className="text-gray-300">{requirement.value_description}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">优先级</label>
                <span className={`priority-badge ${getPriorityClass(requirement.priority)}`}>
                  {requirement.priority}
                </span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">状态</label>
                <span className={`badge ${getStatusClass(requirement.status)}`}>
                  {getStatusText(requirement.status)}
                </span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">交付日期</label>
                <p className="text-gray-300">{new Date(requirement.delivery_date).toLocaleDateString()}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">提出时间</label>
                <p className="text-gray-300">{formatDate(requirement.created_at)}</p>
              </div>
            </div>

            <div className="border-t border-[#334155] pt-4 mt-4">
              <h4 className="text-sm font-medium text-gray-300 mb-3">评审操作</h4>
              <div className="flex space-x-4">
                <button
                  onClick={() => handleStatusChange('approved')}
                  className="btn-primary px-4 py-2 rounded-md font-medium text-sm"
                  disabled={isUpdating}
                >
                  通过
                </button>
                <button
                  onClick={() => handleStatusChange('rejected')}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors"
                  disabled={isUpdating}
                >
                  拒绝
                </button>
                <button
                  onClick={() => handleStatusChange('pending')}
                  className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors"
                  disabled={isUpdating}
                >
                  设为待评审
                </button>
              </div>
            </div>

            <div className="border-t border-[#334155] pt-4 mt-4">
              <h4 className="text-sm font-medium text-gray-300 mb-3">需求操作</h4>
              <div className="flex space-x-4">
                <button
                  onClick={() => {
                    onClose();
                    onEdit();
                  }}
                  className="btn-primary px-4 py-2 rounded-md font-medium text-sm"
                >
                  编辑
                </button>
                <button
                  onClick={handleDelete}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors"
                  disabled={isDeleting}
                >
                  {isDeleting ? '删除中...' : '删除'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequirementDetail;
