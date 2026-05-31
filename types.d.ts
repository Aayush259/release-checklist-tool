interface IRelease {
  id: string;
  name: string;
  date: string;
  status: "PLANNED" | "ONGOING" | "DONE";
  githubPrsMerged: boolean;
  changelogUpdated: boolean;
  testsPassing: boolean;
  githubReleaseCreated: boolean;
  deployedDemo: boolean;
  testedDemo: boolean;
  deployedProduction: boolean;
  remarks: string | null;
  createdAt: string;
  updatedAt: string;
}