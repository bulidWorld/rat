import { useState, useEffect } from 'react';
import './App.css';
import { fetchRequirements } from './services/api';
import RequirementsList from './components/RequirementsList';
import RequirementForm from './components/RequirementForm';
import RequirementDetail from './components/RequirementDetail';
import Navigation from './components/Navigation';
import Sidebar from './components/Sidebar';

function App() {
  const [requirements, setRequirements] = useState([]);
  const [activeTab, setActiveTab] = useState('list');
  const [editingRequirement, setEditingRequirement] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedRequirement, setSelectedRequirement] = useState(null);

  // 获取需求列表
  const loadRequirements = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await fetchRequirements();
      setRequirements(data);
    } catch (err) {
      setError('Failed to load requirements. Please try again later.');
      console.error('Error loading requirements:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadRequirements();
  }, []);

  // 处理需求创建/更新
  const handleRequirementSaved = (updatedRequirement) => {
    if (editingRequirement) {
      // 更新现有需求
      setRequirements(prev => 
        prev.map(req => 
          req.id === updatedRequirement.id ? updatedRequirement : req
        )
      );
      setEditingRequirement(null);
    } else {
      // 添加新需求
      setRequirements(prev => [updatedRequirement, ...prev]);
    }
    setActiveTab('list');
  };

  // 处理需求删除
  const handleRequirementDeleted = (id) => {
    setRequirements(prev => prev.filter(req => req.id !== id));
    if (selectedRequirement?.id === id) {
      setSelectedRequirement(null);
      setShowDetailModal(false);
    }
    if (editingRequirement?.id === id) {
      setEditingRequirement(null);
      setActiveTab('list');
    }
  };

  // 处理需求状态更新
  const handleStatusUpdated = (updatedRequirement) => {
    setRequirements(prev => 
      prev.map(req => 
        req.id === updatedRequirement.id ? updatedRequirement : req
      )
    );
    if (selectedRequirement?.id === updatedRequirement.id) {
      setSelectedRequirement(updatedRequirement);
    }
  };

  // 处理需求查看
  const handleRequirementView = (requirement) => {
    setSelectedRequirement(requirement);
    setShowDetailModal(true);
  };

  // 处理需求编辑
  const handleRequirementEdit = (requirement) => {
    setEditingRequirement(requirement);
    setActiveTab('create');
  };

  // 处理新建需求
  const handleNewRequirement = () => {
    setEditingRequirement(null);
    setActiveTab('create');
  };

  // 处理标签页切换
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setEditingRequirement(null);
  };

  return (
    <div className="app">
      <Navigation />
      
      <div className="main-layout">
        <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />
        
        <main className="main-content">
          <div className="content-container">
            {error && <div className="error-message">{error}</div>}
            
            {activeTab === 'list' ? (
              <RequirementsList 
                requirements={requirements}
                isLoading={isLoading}
                onView={handleRequirementView}
                onEdit={handleRequirementEdit}
                onDelete={handleRequirementDeleted}
                onNewRequirement={handleNewRequirement}
              />
            ) : activeTab === 'create' ? (
              <RequirementForm 
                requirement={editingRequirement}
                onSaved={handleRequirementSaved}
                onCancel={() => setActiveTab('list')}
              />
            ) : null}
          </div>
        </main>
      </div>

      {/* 需求详情模态框 */}
      {showDetailModal && selectedRequirement && (
        <RequirementDetail 
          requirement={selectedRequirement}
          onClose={() => setShowDetailModal(false)}
          onEdit={() => {
            setShowDetailModal(false);
            handleRequirementEdit(selectedRequirement);
          }}
          onDelete={() => {
            handleRequirementDeleted(selectedRequirement.id);
            setShowDetailModal(false);
          }}
          onStatusUpdated={handleStatusUpdated}
        />
      )}
    </div>
  );
}

export default App;