const Sidebar = ({ activeTab, onTabChange }) => {
  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); onTabChange('list'); }} 
          className={`sidebar-item ${activeTab === 'list' ? 'active' : ''}`}
        >
          <svg className="sidebar-icon" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path>
          </svg>
          需求列表
        </a>
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); onTabChange('create'); }} 
          className={`sidebar-item ${activeTab === 'create' ? 'active' : ''}`}
        >
          <svg className="sidebar-icon" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd"></path>
          </svg>
          新建需求
        </a>
      </nav>
    </aside>
  );
};

export default Sidebar;
