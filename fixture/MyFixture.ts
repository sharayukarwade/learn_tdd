
import { test as base } from '@playwright/test';

import { POMManager } from '../pages/pageobjectmanager';

type MyFixtures = {
    pom: POMManager;
};

export const test = base.extend<MyFixtures>({

    pom: async ({ page }, use) => {

        const pom = new POMManager(page);

        await use(pom);

    }

});

export { expect } from '@playwright/test';
