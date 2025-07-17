let conditionalCreate = async () => {
  const userName = new URLSearchParams(window.location.search).get("username");
  if (!userName) {
    showMessage("Thank you for using passkeys!");
    return;
  }

  const rpId = window.origin.split("https://")[1];

  if (PublicKeyCredential === undefined) {
    showError("wat?");
    return;
  }

  if (PublicKeyCredential.getClientCapabilities === undefined) {
    showError(
      "getClientCapabilities() not supported. Try enabling chrome://flags#enable-experimental-web-platform-features"
    );
    return;
  }

  let capabilities;
  try {
    capabilities = await PublicKeyCredential.getClientCapabilities();
  } catch (error) {
    showError("An error occurred: " + error.toString());
    return;
  }

  if (!capabilities.conditionalCreate) {
    showError(
      "Your browser doesn't support passkey upgrades. Try enabling chrome://flags#web-authentication-passkey-upgrades maybe?"
    );
    return;
  }

  showMessage("Trying to make a passkey...");
  let timeoutID = window.setTimeout(() => {
    showMessage(
      "Looks like it's not working. Make sure Chrome can access your passkeys. Try creating one on webauthn.io first to check. Also make sure there is a matching password in GPM with the same username you used to log in."
    );
  }, 10000);
  let credential;
  console.log('Upgrade for ' + rpId);
  console.log(pk);
  try {
    navigator.credentials.create({
      publicKey: {
        challenge: …,
        rp: { … },
        user: { … },
        pubKeyCredParams: [{ type: "public-key", alg: -7 }],
      },
      mediation: "conditional",
    });
  } catch (error) {
    showError("An error occurred: " + error.toString());
    return;
  }
  window.clearTimeout(timeoutID);
  if (!credential) {
    showError("An unknown error occurred");
    return;
  }

  showMessage("Shiny new passkey!");
};

window.setTimeout(() => {
conditionalCreate();
}, 100);
