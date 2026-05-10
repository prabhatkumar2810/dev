module.exports = {
  default: {
    require: ['src/stepDefinitions/hooks.ts', 'src/stepDefinitions/policySubmissionSteps.ts'],
    requireModule: ['ts-node/register'],
    paths: ['features/PolicySubmission.feature'],
    format: [
      'progress-bar',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json'
    ],
    formatOptions: { snippetInterface: 'async-await' },
    parallel: 2
  }
};
