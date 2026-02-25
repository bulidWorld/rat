const Navigation = () => {
  return (
    <nav className="navigation">
      <div className="navigation-container">
        <div className="navigation-left">
          <h1 className="navigation-title">需求管理系统</h1>
        </div>
        <div className="navigation-right">
          <div className="user-info">
            <span className="user-name">张明</span>
            <img 
              className="user-avatar" 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" 
              alt="用户头像" 
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
