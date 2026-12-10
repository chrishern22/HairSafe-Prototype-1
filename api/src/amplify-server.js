// Amplify Hosting compute entrypoint.
// Amplify sets AWS_LAMBDA_FUNCTION_NAME inside its compute runtime, which makes
// index.js skip its local-dev app.listen — so we flag it off and listen here.
process.env.HAIRSAFE_NO_LISTEN = '1';

const { default: app } = await import('./index.js');
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`HairSafe API (Amplify compute) listening on port ${PORT}`);
});
