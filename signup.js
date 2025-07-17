document.getElementById("create-account").addEventListener("click", event => {
  console.log("registering");
  event.preventDefault();
  let username = document.getElementById("login-username").value;
  navigator.credentials.create({
    publicKey: {
      challenge: Uint8Array.from([1, 2, 3, 4]),
      rp: {
        name: "Conditional UI Example"
      },
      user: {
        id: Uint8Array.from(username.split("").map(c => c.codePointAt(0))),
        name: username,
        displayName: username,
      },
      pubKeyCredParams: [],
      authenticatorSelection: {
        userVerification: "required",
        residentKey: "required",
        //authenticatorAttachment: "platform",
      },
    }
  }).then(credential => {
    showMessage("Credential successfully created! Try logging in.");
    document.getElementById("create-account").style.display = "none";
  }).catch(error => {
    showError(error.toString());
  });
});
