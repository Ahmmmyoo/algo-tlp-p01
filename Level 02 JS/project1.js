const jobs = [
  { id: 1001, name: "Upload Files", duration: 5 },
  { id: 1002, name: "Backup Database", duration: 6 },
  { id: 1003, name: "Upload Files", duration: 3 },
  { id: 1004, name: "Generate Report", duration: 2 },
  { id: 1005, name: "", duration: 2 },
  { id: 1006, name: "   ", duration: 4 },
  { id: 1007, name: "       ", duration: undefined },
  { id: 1008, name: "   ", duration: -9 },
  { id: 1009, name: "   ", duration: -3 },
  { id: undefined, name: "   ", duration: undefined },
  { id: undefined, name: "   ", duration: undefined },
  { id: 1012, name: "Send Emails", duration: 4 },
];

const timingSimulationEngine = (job) => {
  return new Promise((resolve) =>
    setTimeout(() => {
      console.log(
        "- Job Successful! ",
        "time taken: ",
        job.duration,
        "seconds",
      );
      resolve();
    }, job.duration * 1000),
  );
};

const jobValidation = (job) => {
  let output = "";
  let error = false;
  if (typeof job.id !== "number" || !Number.isFinite(job.id) || job.id <= 0) {
    output += "\tId isn't valid.\n";
    error = true;
  }
  if (typeof job.name !== "string" || job.name.trim() === "") {
    output += "\tName isn't valid.\n";
    error = true;
  }
  if (
    typeof job.duration !== "number" ||
    !Number.isFinite(job.duration) ||
    job.duration <= 0
  ) {
    output += "\tDuration isn't valid.\n";
    error = true;
  }
  return [output, error];
};

const SmartGateKeeper = async (jobs) => {
  let jobCount = 0;
  for (const job of jobs) {
    jobCount++;
    log.push(job);
    console.log("Job: ", jobCount, " ", job.name);
    const [output, error] = jobValidation(job);
    if (error === true) {
      unsuccessfulJobs.push(job);
      console.log("- Warning: \n", output);
    } else {
      successfulJobs.push(job);
      await timingSimulationEngine(job);
    }
  }
};

let log = [];
let successfulJobs = [];
let unsuccessfulJobs = [];

const program = () => {
  console.log("    ");
  return SmartGateKeeper(jobs);
};

const main = async () => {
  await program();

  console.log("\n=== Final Result ===");
  console.log("total jobs:", log.length);
  console.log("successful jobs: ", successfulJobs.length);
  console.log("unsuccessful jobs: ", unsuccessfulJobs.length);
};

main();
