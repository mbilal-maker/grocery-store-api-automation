import * as allure from 'allure-js-commons';

export interface AllureMeta {
  parentSuite: string;
  suite: string;
  subSuite: string;
  epic: string;
  feature: string;
  story: string;
  owner?: string;
  severity?: 'trivial' | 'minor' | 'normal' | 'critical' | 'blocker';
  tags?: string[];
  description?: string;
}

export async function applyAllureMetadata(meta: AllureMeta): Promise<void> {
  await allure.parentSuite(meta.parentSuite);
  await allure.suite(meta.suite);
  await allure.subSuite(meta.subSuite);
  await allure.epic(meta.epic);
  await allure.feature(meta.feature);
  await allure.story(meta.story);

  if (meta.owner) {
    await allure.owner(meta.owner);
  }

  if (meta.severity) {
    await allure.severity(meta.severity);
  }

  if (meta.tags?.length) {
    await allure.tags(...meta.tags);
  }

  if (meta.description) {
    await allure.description(meta.description);
  }
}
