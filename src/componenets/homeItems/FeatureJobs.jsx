import { useEffect, useState } from "react";
import "./FeatureJobs.css";

const FeatureJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [openJobId, setOpenJobId] = useState(null); // ✅ কোন job এর details খোলা আছে

  useEffect(() => {
    fetch("/src/componenets/homeItems/data/jobs.json")
      .then((response) => response.json())
      .then((data) => setJobs(data));
  }, []);

  return (
    <div className="mt-10 mb-10 featured-jobs">
      <h2 className="section-title">Featured Jobs : {jobs.length}</h2>
      <p className="section-description">
        Here are some of the featured jobs available
      </p>
      <div className="grid gap-4 jobs-list md:grid-cols-2">
        {jobs.map((job) => (
          <div className="skill" key={job.id}>
            <img src={job.logo} alt={job.company_name} />
            <h2 className="skill-title">{job.company_name}</h2>
            <h3 className="skill-title">{job.title}</h3>
            <p className="skill-description">
              <div className="space-x-4 mb-2">
                <button className="btn btn-outline btn-warning">
                  {job.job_type}
                </button>
                <button className="btn btn-outline btn-warning">
                  {job.remote_or_onsite}
                </button>
              </div>
              Experience : {job.experiences} <br />
              💰 : {job.salary} <br />
              📞 : {job.contact_information.phone} {"  "} 📧 :{" "}
              {job.contact_information.email} <br />
              📍 : {job.location} <br />
              <button
                onClick={() =>
                  setOpenJobId(openJobId === job.id ? null : job.id)
                }
                className="btn btn-primary m-5"
              >
                {openJobId === job.id ? "Hide Details" : "Details"}
              </button>
              {openJobId === job.id && (
                <div className="details-div">
                  <p>
                    <strong>Job Details:</strong> {job.job_description}
                  </p>
                  <p>
                    <strong>Job Responsibility:</strong>{" "}
                    {job.job_responsibility}
                  </p>
                  <p>
                    <strong>Education:</strong> {job.educational_requirements}
                  </p>

                  <button className="btn btn-primary m-5">Apply</button>
                </div>
              )}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureJobs;
