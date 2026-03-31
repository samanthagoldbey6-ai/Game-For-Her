

let step = 0;

function choose(option) {
    const text = 
    document. getElementById("text");
    const choices = 
    document. getElementById("choices");

    step++; // Increment step here

    // STEP 1 - Introduction
    if (step === 1) { 
        text.innerHTML = "First question. You get a message from me. What do you do?";
        choices.innerHTML = `
        <button onclick="choose(1)">Reply instantly</button>
        <button onclick="choose(2)">Wait a bit</button>
        <button onclick="choose(3)">Ignore (rude)</button>
        `;
    }

    //STEP 2
    else if (step === 2) {
        if (option === 1) text.innerHTML =
        "Replying instantly...okay I see how it is"
        if (option === 2) text.innerHTML =
        "Taking your time... trying to seem chill"
        if (option === 3) text.innerHTML =
        "Ignoring me?? mean..."

        choices.innerHTML = '<button onclick="choose(1)">Continue</button>';
    }
    
    else if (step === 3) {
        text.innerHTML = "Pick the vibe you prefer:";
        choices.innerHTML = `
        <button onclick="choose(1)">Late night talks</button>
        <button onclick="choose(2)">Bullying each other</button>
        <button onclick="choose(3)">Random deep chats</button>
        `;
    }

    //STEP 4
    else if (step === 4) {
      if (option === 1) text.innerHTML =
      "Late night talks... yeah those hit different"
      if (option === 2) text.innerHTML =
      "Bullying each other... so basically us"
      if (option === 3) text.innerHTML =
      "Deep chats.. didn't expect that but I respect it" ;
      
      choices.innerHTML = '<button onclick="choose(1)">Continue</button>';
    }

        //STEP 5 - Your role
        else if (step === 5) {
            text.innerHTML = "What's your usual role?";
            choices.innerHTML = `
            <button onclick="choose(1)">The nice one</button>
            <button onclick="choose(2)">The menace</button>
            <button onclick="choose(3)">Depends on the day</button>
            `;
        }

        //STEP 6
        else if (step === 6) {
          if (option === 1) text.innerHTML =
          "The nice one? I'll have to test that"
          if (option === 2) text.innerHTML =
          "The menace? Totallyy"
          if (option === 3) text.innerHTML =
          "Depends on the day... fair enough honestly";

          choices.innerHTML = `<button onclick="choose(1)">Continue</button>`;
        }

         //STEP 7 - Why are you playing?
         else if (step === 7) {
            text.innerHTML = "Why are you still playing this?";
            choices.innerHTML = `
            <button onclick="choose(1)">It's fun</button>
            <button onclick="choose(2)">I'm bored</button>
            <button onclick="choose(3)">I like you a little</button>
            `;
        }

        //STEP 8 Response
        else if (step === 8) {
            if (option === 1) text.innerHTML =
            "Good answer. You clearly have taste"
            if (option === 2) text.innerHTML =
            "Wow.. I'll pretend I didnt see that"
            if (option === 3) text.innerHTML =
            "Hmm...Interesting answer"

            choices.innerHTML = `<button onclick="choose(1)">Continue</button>`;

        }

        //STEP 9 - Final scenario
        else if (step === 9) {
            text.innerHTML = "Final scenario. We're on a call. What happens?";
            choices.innerHTML = `
            <button onclick="choose(1)">We talk for hours</button>
            <button onclick="choose(2)">We just send memes</button>
            <button onclick="choose(3)">We argue about something dumb (like batman)</button>
            `;
        }

        //STEP 10 - Outcome
        else if (step === 10) {
            if (option ===1) text.innerHTML =
            "Talking for hours... fun!"
            if (option === 2) text.innerHTML =
            "Memes..love that!"
            if (option === 3) text.innerHTML =
            "Arguing... yeah I can see that happening (I am the real Batman)"

            choices.innerHTML = `<button onclick="choose(1)">Final question</button>`;
        }

        //STEP 11 - Keep talking?
        else if (step === 11) {
            text.innerHTML = "Final question. Should you keep talking to me?";
            choices.innerHTML = `<button onclick="choose(1)">Yes</button>
            <button onclick="choose(2)">Also yes</button>
            <button onclick="choose(3)">Obviosly yes</button>`;
        }

        //STEP 12 - FINAL SCREEN
        else if (step === 12) {
            text.innerHTML =
            "Congrats. You finished the game!!!" +
            "This was kinda just an excuse to say I like talking to you";

            choices.innerHTML = "";
        }
}

        
        


