import { useState, useEffect } from 'react';
import { createRequirement, updateRequirement } from '../services/api';

const RequirementForm = ({ requirement, onSaved, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    source: '',
    value_description: '',
    status: 'pending',
    delivery_date: '',
    priority: 5,
    created_by: 1 // 默认用户ID
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // 初始化表单数据
  useEffect(() => {
    if (requirement) {
      setFormData({
        title: requirement.title || '',
        description: requirement.description || '',
        source: requirement.source || '',
        value_description: requirement.value_description || '',
        status: requirement.status || 'pending',
        delivery_date: requirement.delivery_date ? new Date(requirement.delivery_date).toISOString().split('T')[0] : '',
        priority: requirement.priority || 5,
        created_by: requirement.created_by || 1
      });
    } else {
      // 重置表单
      setFormData({
        title: '',
        description: '',
        source: '',
        value_description: '',
        status: 'pending',
        delivery_date: '',
        priority: 5,
        created_by: 1
      });
    }
  }, [requirement]);

  // 表单验证
  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = '需求标题不能为空';
    }

    if (!formData.description.trim()) {
      newErrors.description = '需求描述不能为空';
    }

    if (!formData.source.trim()) {
      newErrors.source = '需求来源不能为空';
    }

    if (!formData.value_description.trim()) {
      newErrors.value_description = '需求价值描述不能为空';
    }

    if (!formData.delivery_date) {
      newErrors.delivery_date = '交付日期不能为空';
    }

    if (formData.priority < 1 || formData.priority > 10) {
      newErrors.priority = '优先级必须在1-10之间';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 处理表单提交
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      let result;
      if (requirement) {
        // 更新现有需求
        result = await updateRequirement(requirement.id, formData);
      } else {
        // 创建新需求
        result = await createRequirement(formData);
      }

      onSaved(result);
    } catch (error) {
      console.error('Error saving requirement:', error);
      alert('保存需求失败，请稍后重试。');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 处理表单字段变化
  const handleChange = (e) => {
    const { name, value, type } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value) || 0 : value
    }));

    // 清除对应字段的错误
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <div>
      {/* 表单标题和返回按钮 */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">{requirement ? '编辑需求' : '新建需求'}</h2>
        <button
          className="btn-secondary px-6 py-2 rounded-md font-medium"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          返回列表
        </button>
      </div>

      <div className="bg-[#1E293B] rounded-lg p-6 shadow-md">
        <form onSubmit={handleSubmit}>
          {/* 表单字段 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">需求标题</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="input-field w-full px-3 py-2 rounded-md"
                disabled={isSubmitting}
                placeholder="请输入需求标题"
                required
              />
              {errors.title && <span className="form-error">{errors.title}</span>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">优先级 (1-10，1级最高)</label>
              <input
                type="number"
                id="priority"
                name="priority"
                min="1"
                max="10"
                value={formData.priority}
                onChange={handleChange}
                className="input-field w-full px-3 py-2 rounded-md"
                disabled={isSubmitting}
                placeholder="请输入优先级"
                required
              />
              {errors.priority && <span className="form-error">{errors.priority}</span>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">需求来源</label>
              <input
                type="text"
                id="source"
                name="source"
                value={formData.source}
                onChange={handleChange}
                className="input-field w-full px-3 py-2 rounded-md"
                disabled={isSubmitting}
                placeholder="请输入需求来源"
                required
              />
              {errors.source && <span className="form-error">{errors.source}</span>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">交付日期</label>
              <input
                type="date"
                id="delivery_date"
                name="delivery_date"
                value={formData.delivery_date}
                onChange={handleChange}
                className="input-field w-full px-3 py-2 rounded-md"
                disabled={isSubmitting}
                required
              />
              {errors.delivery_date && <span className="form-error">{errors.delivery_date}</span>}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-1">需求描述</label>
            <textarea
              id="description"
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              className="input-field w-full px-3 py-2 rounded-md"
              disabled={isSubmitting}
              placeholder="请输入需求详细描述"
              required
            ></textarea>
            {errors.description && <span className="form-error">{errors.description}</span>}
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-1">需求价值描述</label>
            <textarea
              id="value_description"
              name="value_description"
              rows="3"
              value={formData.value_description}
              onChange={handleChange}
              className="input-field w-full px-3 py-2 rounded-md"
              disabled={isSubmitting}
              placeholder="请输入需求价值描述"
              required
            ></textarea>
            {errors.value_description && <span className="form-error">{errors.value_description}</span>}
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-1">评审状态</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="input-field w-full px-3 py-2 rounded-md"
              disabled={isSubmitting}
            >
              <option value="pending">待评审</option>
              <option value="approved">已通过</option>
              <option value="rejected">已拒绝</option>
            </select>
          </div>

          {/* 表单提交按钮 */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              className="px-6 py-2 bg-[#334155] text-gray-300 rounded-md font-medium hover:bg-[#475569]"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              取消
            </button>
            <button
              type="submit"
              className="btn-primary px-6 py-2 rounded-md font-medium"
              disabled={isSubmitting}
            >
              <svg className="w-5 h-5 mr-2 inline" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
              </svg>
              {isSubmitting ? '保存中...' : '保存'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RequirementForm;