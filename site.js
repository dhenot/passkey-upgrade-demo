let conditionalCreate = async () => {
  const searchParams = new URLSearchParams(window.location.search);
  if (searchParams.has("signup")) {
    // Don't create a passkey on signup.
    return;
  }
  const userName = searchParams.get("username");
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
  let pk = 
      {
        challenge: Uint8Array.from([1, 2, 3, 4]),
        rp: { 
          name: "Passkey Upgrade Demo",
          id: window.location.hostname,
        },
        user: {
          id: Uint8Array.from(userName.split("").map(c => c.codePointAt(0))),
          name: userName,
          displayName: userName,
        },
        pubKeyCredParams: [{ type: "public-key", alg: -7 }],
        authenticatorSelection: {
          userVerification: "discouraged",
          residentKey: "required",
        },
      };
  console.log(pk);
  try {
    credential = await navigator.credentials.create({
      publicKey: pk,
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
