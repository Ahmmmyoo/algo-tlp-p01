console.log(`Resilient Task Schedular & Logger`);

const jobs = [
  { id: 1101, name: "Check Data", duration: 1 },
  { id: 1102, name: "Check Post", duration: 1 },
  { id: 1103, name: "Check Comment", duration: 1 },
  { id: 1013, name: "Backup Server", duration: 5 },
  { id: 1023, name: "Upload DB", duration: 5 },
  { id: 1002, name: "Backup Database", duration: 6 },
  { id: 1003, name: "Upload Files", duration: 3 },
  { id: 1003, name: "Upload Data", duration: 3 },
  { id: 1004, name: "Generate Report", duration: 2 },
  { id: 1005, name: "", duration: 2 },
  { id: 1003, name: "Files Delete", duration: 3 },
  { id: 1006, name: "   ", duration: 4 },
  { id: 1007, name: "       ", duration: undefined },
  { id: 1027, name: "       ", duration: undefined },
  { id: 1047, name: "       ", duration: undefined },
  { id: 1008, name: "   ", duration: -9 },
  { id: 1009, name: "   ", duration: -3 },
  { id: undefined, name: "   ", duration: undefined },
  { id: undefined, name: "   ", duration: undefined },
  { undefined },
  { id: 1012, name: "Send Emails", duration: 4 },
  {},
  { undefined },
];

const timingSimulationEngine = (job) => {
  return new Promise((resolve) =>
    setTimeout(() => {
      resolve();
    }, job.duration * 100),
  );
};

const usedJobIds = new Set();
const jobValidation = (job) => {
  let output = "";
  let error = false;
  let errorReasons = [];
  const jobExecutionTime = Date.now();
  if (job === null || job === undefined) {
    output += "\tAll fields not present.\n";
    error = true;
    errorReasons.push("All fields not present");
  }
  if (typeof job.id !== "number" || !Number.isFinite(job.id) || job.id <= 0) {
    error = true;
    errorReasons.push("Job ID Error");
  } else if (usedJobIds.has(job.id)) {
    output += "\tID Duplicated.\n";
    error = true;
    errorReasons.push("Job ID Duplicate Error");
  } else {
    usedJobIds.add(job.id);
  }
  if (typeof job.name !== "string" || job.name.trim() === "") {
    output += "\tName isn't valid.\n";
    error = true;
    errorReasons.push("Job Name Error");
  }
  if (
    typeof job.duration !== "number" ||
    !Number.isFinite(job.duration) ||
    job.duration <= 0
  ) {
    output += "\tDuration isn't valid.\n";
    error = true;
    errorReasons.push("Job Duration Error");
  }
  return [output, error, errorReasons, jobExecutionTime];
};

const SmartGateKeeper = async (jobs) => {
  let jobCount = 0;
  for (const job of jobs) {
    jobCount++;
    let [output, error, errorReason, jobExecutionTime] = jobValidation(job);
    if (error === true) {
      log.push({
        ...job,
        output,
        error,
        errorReason,
        ExecutionTime: Date.now() - jobExecutionTime,
        status: "unsuccessful",
      });
      unsuccessfulJobs.push(job);
      // console.log("- Warning: \n", output);
    } else {
      try {
        await timingSimulationEngine(job);
      } catch (error) {
        console.log(`Error Running TimingSimulator \nError:${error}`);
      }
      log.push({
        ...job,
        output,
        error,
        errorReason,
        ExecutionTime: Date.now() - jobExecutionTime,
        status: "successful",
      });
      successfulJobs.push(job);
      console.log(
        `Job:${jobCount} \tID:${job.id} ${job.name} \t\t\t\t\tExecution Time:${log.at(-1).ExecutionTime}milliseconds`,
      );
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
  const executionTimeStart = Date.now();
  try {
    await program();

    console.log("\n=== Final Result ===");
    console.log("total jobs:", log.length);
    console.log("successful jobs: ", successfulJobs.length);
    console.log("unsuccessful jobs: ", unsuccessfulJobs.length);
  } catch (error) {
    console.log(`Error Running Program \nError:${error}`);
  }

  const executionTimeEnd = Date.now();
  const executionTime = executionTimeEnd - executionTimeStart;

  console.log("Execution Time: ", executionTime, "milliseconds");

  // console.table(log);
};

main();
