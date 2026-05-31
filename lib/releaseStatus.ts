import { ReleaseStatus } from "@/lib/generated/prisma/enums";

export type ReleaseStepState = {
    githubPrsMerged: boolean;
    changelogUpdated: boolean;
    testsPassing: boolean;
    githubReleaseCreated: boolean;
    deployedDemo: boolean;
    testedDemo: boolean;
    deployedProduction: boolean;
};

const RELEASE_STEP_KEYS: (keyof ReleaseStepState)[] = [
    "githubPrsMerged",
    "changelogUpdated",
    "testsPassing",
    "githubReleaseCreated",
    "deployedDemo",
    "testedDemo",
    "deployedProduction",
];

export function getReleaseStatus(steps: ReleaseStepState) {
    const completedSteps = RELEASE_STEP_KEYS.filter((key) => steps[key]).length;

    if (completedSteps === 0) {
        return ReleaseStatus.PLANNED;
    }

    if (completedSteps === RELEASE_STEP_KEYS.length) {
        return ReleaseStatus.DONE;
    }

    return ReleaseStatus.ONGOING;
}
