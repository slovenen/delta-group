
export function initNode02Auth() {
  const timer = setTimeout(() => {
    window.authenticate = (username, password) => {
      if (
        username === "delChop17_" &&
        password === "HELLOshakespeare" || "HELLOSHAKESPEARE"
      ) {
        console.log(
          "%c[ ACCESS GRANTED ]",
          "color: #A8FF60; font-size: 18px; font-weight: bold;"
        );

        console.log(
          "%cAuthentication successful.",
          "color: #A8FF60; font-size: 14px;"
        );

        const nodeUrl = `${window.location.origin}/#/node/03`;

        console.log(
          "%cNEXT DESTINATION:",
          "color: #A8FF60; font-weight: bold;"
        );

        console.log(nodeUrl);

        return "ACCESS GRANTED";
      }

      console.warn(
        "%c[ ACCESS DENIED ] Invalid credentials.",
        "color: #ff5555; font-weight: bold;"
      );

      return "ACCESS DENIED";
    };

    console.log(
      "%c╔═══════════════════════════════════════════╗",
      "color: #A8FF60; font-weight: bold;"
    );
    console.log(
      "%c║              DELTA GROUP                  ║",
      "color: #A8FF60; font-weight: bold;"
    );
    console.log(
      "%c║           RESTRICTED ACCESS               ║",
      "color: #A8FF60; font-weight: bold;"
    );
    console.log(
      "%c╠═══════════════════════════════════════════╣",
      "color: #A8FF60; font-weight: bold;"
    );
    console.log(
      "%c║     AUTHENTICATION REQUIRED de******7_    ║",
      "color: #A8FF60; font-weight: bold;"
    );
    console.log(
      "%c║  формат authenticate(\"user\", \"password\")  ║",
      "color: #A8FF60; font-weight: bold;"
    );
    console.log(
      "%c╚═══════════════════════════════════════════╝",
      "color: #A8FF60; font-weight: bold;"
    );

    console.log(
      "%cUse: authenticate('username', 'password')",
      "color: #ffffff; font-size: 13px;"
    );
  }, 30000);

  return () => {
    clearTimeout(timer);
    delete window.authenticate;
  };
}
