import { useState } from 'react';
import { deleteRequirement } from '../services/api';

const RequirementsList = ({ requirements, isLoading, onView, onEdit, onDelete, onNewRequirement }) => {
  const [sortField, setSortField] = useState('created_at');
  const [sortDirection, setSortDirection] = useState('desc');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // 处理排序
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // 处理需求删除
  const handleDelete = async (id) => {
    if (window.confirm('确定要删除这个需求吗？')) {
      try {
        await deleteRequirement(id);
        onDelete(id);
      } catch (error) {
        console.error('Error deleting requirement:', error);
        alert('删除需求失败，请稍后重试。');
      }
    }
  };

  // 获取排序后的需求列表
  const getSortedRequirements = () => {
    let filtered = [...requirements];

    // 状态筛选
    if (filterStatus) {
      filtered = filtered.filter(req => req.status === filterStatus);
    }

    // 优先级筛选
    if (filterPriority) {
      const [min, max] = filterPriority.split('-').map(Number);
      filtered = filtered.filter(req => req.priority >= min && req.priority <= max);
    }

    // 搜索筛选
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(req =>
        req.title.toLowerCase().includes(query) ||
        req.description.toLowerCase().includes(query) ||
        req.source.toLowerCase().includes(query)
      );
    }

    // 排序
    return filtered.sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (sortField === 'created_at' || sortField === 'updated_at' || sortField === 'delivery_date') {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      }

      if (aVal < bVal) {
        return sortDirection === 'asc' ? -1 : 1;
      }
      if (aVal > bVal) {
        return sortDirection === 'asc' ? 1 : -1;
      }
      return 0;
    });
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

  const sortedRequirements = getSortedRequirements();

  if (isLoading) {
    return <div className="loading">加载需求中...</div>;
  }

  return (
    <>
      {/* 页面标题和新建按钮 */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">需求列表</h2>
        <button
          onClick={onNewRequirement}
          className="btn-primary px-6 py-2 rounded-md font-medium flex items-center"
        >
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd"></path>
          </svg>
          新建需求
        </button>
      </div>

      {/* 筛选和搜索 */}
      <div className="bg-[#1E293B] rounded-lg p-4 mb-6 shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">状态</label>
            <select
              className="input-field w-full px-3 py-2 rounded-md"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="">全部</option>
              <option value="pending">待评审</option>
              <option value="approved">已通过</option>
              <option value="rejected">已拒绝</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">优先级</label>
            <select
              className="input-field w-full px-3 py-2 rounded-md"
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
            >
              <option value="">全部</option>
              <option value="1-3">高 (1-3)</option>
              <option value="4-7">中 (4-7)</option>
              <option value="8-10">低 (8-10)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">搜索</label>
            <div className="relative">
              <input
                type="text"
                placeholder="搜索需求..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field w-full px-3 py-2 rounded-md pl-10"
              />
              <svg className="w-5 h-5 absolute left-3 top-2.5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* 需求表格 */}
      <div className="bg-[#1E293B] rounded-lg overflow-hidden shadow-md">
        <table className="min-w-full divide-y divide-[#4F46E5]">
          <thead className="bg-[#334155]">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('title')}>
                  标题
                  <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
                  </svg>
                </div>
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('priority')}>
                  优先级
                  <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
                  </svg>
                </div>
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">状态</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">交付日期</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                <div className="flex items-center cursor-pointer" onClick={() => handleSort('created_at')}>
                  提出时间
                  <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
                  </svg>
                </div>
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">操作</th>
            </tr>
          </thead>
          <tbody className="bg-[#1E293B] divide-y divide-[#334155]">
            {sortedRequirements.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-8 text-gray-400">
                  没有找到符合条件的需求
                </td>
              </tr>
            ) : (
              sortedRequirements.map(requirement => (
                <tr key={requirement.id} className="hover:bg-[#334155]">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-white">{requirement.title}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`priority-badge ${getPriorityClass(requirement.priority)}`}>
                      {requirement.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`badge ${getStatusClass(requirement.status)}`}>
                      {getStatusText(requirement.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-300">{new Date(requirement.delivery_date).toLocaleDateString()}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-300">{formatDate(requirement.created_at)}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => onView(requirement)}
                      className="text-indigo-400 hover:text-indigo-300 mr-4"
                    >
                      查看
                    </button>
                    <button
                      onClick={() => onEdit(requirement)}
                      className="text-green-400 hover:text-green-300 mr-4"
                    >
                      编辑
                    </button>
                    <button
                      onClick={() => handleDelete(requirement.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      删除
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default RequirementsList;