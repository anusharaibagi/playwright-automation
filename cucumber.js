module.exports = {
  default: {
    require: ["features/step_definitions/*.js", "features/support/*.js"],
    format: ["html:cucumber-report.html"],
    tags: "@Regression",
    retry: 1
  }
};



// ** — means "any subfolder inside" (allows nested folders)
// *.js — means "all .js files"
