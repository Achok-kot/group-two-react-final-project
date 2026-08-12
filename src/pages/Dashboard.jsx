import DashboardCard from "../Components/DashboardCard";
import dashboardData from "../data/dashboardData";
import 'bootstrap/dist/css/bootstrap.min.css';


export default function Dashboard(){
    
return (
  <div className="container mt-4">
  <div className="row g-4">
    {dashboardData.map((data) => (
      <div key={data.id} className="col-12 col-md-6">
        <div className="card h-100 shadow border-2">
          <div className="card-body">
            <DashboardCard
              topic={data.topic}
              Number={data.Number}
            />
          </div>
        </div>
      </div>
    ))}
  </div>
</div>
);
}
