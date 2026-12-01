
import './App.css';

interface PlatformService {
  name: string;
  technology: string;
  status: 'Online' | 'In Progress' | 'Planned';
}

const services: PlatformService[] = [
  {
    name: 'Application Registry',
    technology: 'Node.js + Koa',
    status: 'In Progress',
  },
  {
    name: 'Service Catalog',
    technology: 'Java + Spring Boot',
    status: 'Planned',
  },
  {
    name: 'Deployment Service',
    technology: 'Go + gRPC',
    status: 'Planned',
  },
  {
    name: 'Monitoring Service',
    technology: 'Python',
    status: 'Planned',
  },
];

function App() {
  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Nimbus</h1>
          <p>Enterprise Developer Platform</p>
        </div>

        <span className="user">Developer</span>
      </header>

      <main className="container">
        <section className="welcome">
          <h2>Welcome to Nimbus Developer Portal</h2>
          <p>
            Manage applications, services, deployments
            and platform health from one place.
          </p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <h3>Applications</h3>
            <strong>0</strong>
          </div>

          <div className="stat-card">
            <h3>Microservices</h3>
            <strong>{services.length}</strong>
          </div>

          <div className="stat-card">
            <h3>Deployments</h3>
            <strong>0</strong>
          </div>

          <div className="stat-card">
            <h3>Active Incidents</h3>
            <strong>0</strong>
          </div>
        </section>

        <section className="services">
          <h2>Platform Services</h2>

          <div className="service-list">
            {services.map((service) => (
              <div className="service-card" key={service.name}>
                <div>
                  <h3>{service.name}</h3>
                  <p>{service.technology}</p>
                </div>

                <span className={`status ${service.status.toLowerCase().replaceAll(' ', '-')}`}>
                  {service.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;