const message = document.getElementById("message");

const count = document.getElementById("count");

const remaining = document.getElementById("remaining");

const warning = document.getElementById("warning");

const maxCharacters = 200;

message.addEventListener("input", function () {

    let typedCharacters = message.value.length;

    count.textContent = typedCharacters;

    let remainingCharacters = maxCharacters - typedCharacters;

    remaining.textContent =
        remainingCharacters + " characters remaining";

    if (typedCharacters >= maxCharacters) {

        warning.textContent =
            "Warning: You have reached the maximum character limit!";

    } else {

        warning.textContent = "";

    }

});