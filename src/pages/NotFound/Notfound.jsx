import { Link } from 'react-router-dom';


export default function Notfound() {
  return (
    <>
    
      
      <div 
        className="d-flex align-items-center justify-content-center" 
        style={{ 
          minHeight: '80vh',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >

        <div style={{ 
          position: 'absolute',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
          top: '-50px',
          right: '-50px'
        }}></div>
        <div style={{
          position: 'absolute',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
          bottom: '-30px',
          left: '-30px'
        }}></div>

        <div className="text-center px-3" style={{ position: 'relative', zIndex: 1 }}>
          <h1 className="display-1 fw-bold text-white" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>404</h1>
          <h2 className="mb-4 fw-bold text-white">Oops! Page Not Found</h2>
          <p className="lead mb-5 text-white" style={{ fontSize: '1.1rem', opacity: 0.9 }}>
            Sorry, the page you are looking for doesn't exist. It might have been removed or the URL might be incorrect.
          </p>
          
          <div className="mb-4">
            <i className="fas fa-exclamation-triangle" style={{ fontSize: '100px', color: '#ffd700', textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}></i>
          </div>

          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Link 
              to="/" 
              className="btn btn-light btn-lg fw-bold"
              style={{ 
                transition: 'transform 0.3s, box-shadow 0.3s',
                minWidth: '200px'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-3px)';
                e.target.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              <i className="fas fa-home me-2"></i>Go Back Home
            </Link>
            <Link 
              to="/about" 
              className="btn btn-outline-light btn-lg fw-bold"
              style={{ 
                transition: 'transform 0.3s, box-shadow 0.3s',
                minWidth: '200px'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-3px)';
                e.target.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              <i className="fas fa-info-circle me-2"></i>About Us
            </Link>
          </div>

          <div className="mt-5 pt-5">
            <p className="text-white small">
              Need help? <Link to="/contact" className="text-light fw-bold text-decoration-none">Contact Support</Link>
            </p>
          </div>
        </div>
      </div>

     
    </>
  )
}
