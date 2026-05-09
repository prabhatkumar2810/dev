module.exports = {
  default: {
    require: ['src/stepDefinitions/hooks.ts', 'AUTO-456/stepDefinitions/auto456PolicySubmissionSteps.ts'],
    requireModule: ['ts-node/register'],
    paths: ['AUTO-456/PolicySubmission.feature'],
    format: [
      'progress-bar',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json'
    ],
    formatOptions: { snippetInterface: 'async-await' },
    parallel: 2
  }
};
