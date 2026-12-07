// What every click means. This file is the adventure's script and its two small puzzles: search
// the room for a brass gear and an old key, fit the gear into the engine, then use the key on the
// drawer after the engine has revealed the moon-code. It owns no pixels and no browser APIs.

import { PHASE_WIN } from './world.js';
import { ITEMS } from './inventory.js';

function speak(dialogue, speaker, text, mood = 'calm') {
  dialogue.say([{ speaker, text, mood }]);
}

function win(world, dialogue, audio) {
  if (world.phase === PHASE_WIN) return;
  world.flags.won = true;
  world.phase = PHASE_WIN;
  world.winClock = 0;
  dialogue.close();
  audio.win();
}

export function interact(world, dialogue, audio, hotspotId) {
  const flags = world.flags;
  audio.click();

  if (hotspotId === 'bookshelf') {
    if (!flags.clueRead) {
      flags.clueRead = true;
      dialogue.say([
        {
          speaker: 'Narrator',
          text: 'A leather journal falls open at a page of diagrams. In the margin, in Grandfather\u2019s looping hand:',
          mood: 'calm',
        },
        {
          speaker: 'Mira',
          text: '\u201cThe engine sleeps without its brass heart. Its first turn writes the moon-code that wakes the little dial.\u201d',
          mood: 'wonder',
        },
        {
          speaker: 'Mira',
          text: 'So: a gear for the engine, then the code for the drawer. And the cat is sleeping on something that glints...',
          mood: 'happy',
        },
      ]);
      return;
    }
    if (!flags.machineFixed) {
      speak(dialogue, 'Mira', 'The journal keeps pointing at the engine: brass heart first, moon-code second. The workbench looked promising.', 'calm');
    } else if (!flags.drawerUnlocked) {
      speak(dialogue, 'Mira', 'The margin note again: \u201cThe key is old, the dial is older. Turn the key, then set the moon.\u201d The locked drawer is waiting.', 'calm');
    } else {
      speak(dialogue, 'Mira', 'The journal is full of engines that sing and moons that keep time. Grandfather would have liked this night.', 'happy');
    }
    return;
  }

  if (hotspotId === 'workbench') {
    if (!flags.gearFound) {
      flags.gearFound = true;
      world.addItem('gear');
      audio.collect();
      dialogue.say([
        {
          speaker: 'Narrator',
          text: 'Under a curl of blue paper: a brass gear, still warm, its teeth bright as new coins.',
          mood: 'calm',
        },
        {
          speaker: 'Mira',
          text: 'The engine\u2019s missing heart! I\u2019ve put it in my pocket. Now to find the socket that wants it.',
          mood: 'happy',
        },
      ]);
      return;
    }
    if (!flags.machineFixed) {
      speak(dialogue, 'Mira', 'Sawdust, a bent screwdriver, three screws that do not match anything. The gear is already safe in my pocket.', 'calm');
    } else {
      speak(dialogue, 'Mira', 'The bench looks smaller now that the engine is awake. Or perhaps I am simply taller.', 'happy');
    }
    return;
  }

  if (hotspotId === 'cat') {
    if (!flags.keyFound) {
      flags.keyFound = true;
      flags.catWoke = true;
      world.addItem('key');
      audio.collect();
      dialogue.say([
        {
          speaker: 'Narrator',
          text: 'The cat stretches one paw, yawns enormously, and rolls off the cushion. An old brass key was tucked beneath it.',
          mood: 'calm',
        },
        {
          speaker: 'Mira',
          text: 'A moon-shaped key! The drawer\u2019s little keyhole has been waiting for this. Sorry to wake you, Whiskers.',
          mood: 'happy',
        },
      ]);
      return;
    }
    if (!flags.machineFixed) {
      speak(dialogue, 'Mira', 'The cat is asleep again, pretending it was never disturbed. The key is already in my pocket.', 'happy');
    } else {
      speak(dialogue, 'Mira', 'Whiskers purrs at the engine\u2019s hum. Cats always know when a house is happy.', 'happy');
    }
    return;
  }

  if (hotspotId === 'machine') {
    if (flags.machineFixed) {
      dialogue.say([
        {
          speaker: 'Narrator',
          text: `The Moonlight Engine turns smoothly, its glass heart full of light. The brass readout still says ${world.code.join(' \u00b7 ')}.`,
          mood: 'calm',
        },
        {
          speaker: 'Mira',
          text: 'Three rings, one number each: the moon-code. The drawer\u2019s dial is listening for exactly this.',
          mood: 'wonder',
        },
      ]);
      return;
    }
    if (world.hasItem('gear')) {
      dialogue.say([
        {
          speaker: 'Mira',
          text: 'The heart socket is empty and hungry. I have the brass gear in my pocket \u2014 I should hold it and click the engine.',
          mood: 'wonder',
        },
      ]);
      return;
    }
    dialogue.say([
      {
        speaker: 'Mira',
        text: 'A beautiful, stubborn machine with a gear-shaped hole in its chest. Something on the workbench might fit.',
        mood: 'calm',
      },
      {
        speaker: 'Narrator',
        text: 'A little plaque beneath the socket reads: MOONLIGHT ENGINE \u2014 BRASS HEART REQUIRED.',
        mood: 'calm',
      },
    ]);
    return;
  }

  if (hotspotId === 'drawer') {
    if (flags.drawerUnlocked && flags.machineFixed) {
      win(world, dialogue, audio);
      return;
    }
    if (flags.drawerUnlocked) {
      dialogue.say([
        {
          speaker: 'Narrator',
          text: 'The drawer hangs open. Inside, three brass rings wait around a dark little moon-dial.',
          mood: 'calm',
        },
        {
          speaker: 'Mira',
          text: 'The rings want a number, and the number is sleeping in the engine. I need to wake it first.',
          mood: 'wonder',
        },
      ]);
      return;
    }
    if (world.hasItem('key')) {
      dialogue.say([
        {
          speaker: 'Mira',
          text: 'Locked tight. The keyhole is shaped like a crescent moon \u2014 and I happen to have a crescent-moon key. I should hold it and click the drawer.',
          mood: 'happy',
        },
      ]);
      return;
    }
    dialogue.say([
      {
        speaker: 'Mira',
        text: 'The drawer is locked, and the keyhole is a tiny crescent. Something in this room must open it.',
        mood: 'calm',
      },
      {
        speaker: 'Narrator',
        text: 'From the cushion by the workbench comes a soft, sleepy purr.',
        mood: 'calm',
      },
    ]);
    return;
  }

  if (hotspotId === 'window') {
    if (flags.machineFixed) {
      dialogue.say([
        {
          speaker: 'Narrator',
          text: 'Moonlight leans through the glass and settles on the engine like a hand on a shoulder.',
          mood: 'calm',
        },
        {
          speaker: 'Mira',
          text: 'The moon is very close tonight. Grandfather always said it kept the workshop warm.',
          mood: 'wonder',
        },
      ]);
    } else {
      dialogue.say([
        {
          speaker: 'Narrator',
          text: 'A full moon hangs above the crooked rooftops. The glass is cold; the room behind you is not.',
          mood: 'calm',
        },
        {
          speaker: 'Mira',
          text: 'If the city takes this workshop at dawn, it will take the moon-view too. Not if I can help it.',
          mood: 'worried',
        },
      ]);
    }
    return;
  }

  speak(dialogue, 'Mira', 'Nothing there but dust and the smell of old wood.', 'calm');
}

function wrongItem(dialogue, itemId, hotspotId) {
  const item = ITEMS[itemId];
  const name = item ? item.name : 'That';
  const lines = {
    bookshelf: `${name} is not a bookmark. The journal has enough mysteries already.`,
    workbench: `The workbench has no use for the ${name.toLowerCase()}. It is already busy being a workbench.`,
    cat: `The cat declines the ${name.toLowerCase()} with enormous dignity.`,
    window: `The ${name.toLowerCase()} clicks against the glass. Outside, the moon keeps its own counsel.`,
    machine: `The ${name.toLowerCase()} does not belong in the engine. The empty socket wants something with teeth.`,
    drawer: `The ${name.toLowerCase()} is the wrong shape for the keyhole. It belongs somewhere else.`,
  };
  speak(dialogue, 'Mira', lines[hotspotId] ?? `That is not how the ${name.toLowerCase()} is meant to be used.`, 'worried');
}

export function useItem(world, dialogue, audio, itemId, hotspotId) {
  const flags = world.flags;

  if (itemId === 'gear' && hotspotId === 'machine') {
    if (flags.machineFixed) {
      audio.error();
      speak(dialogue, 'Mira', 'The engine already has its brass heart. It is turning beautifully.', 'happy');
      return;
    }
    world.removeItem('gear');
    flags.machineFixed = true;
    flags.codeRevealed = true;
    world.machineHeat = 0.25;
    audio.insertGear();
    dialogue.say([
      {
        speaker: 'Narrator',
        text: 'The gear settles into the socket with a deep, satisfying click. Somewhere inside the machine, a hundred smaller gears wake up.',
        mood: 'calm',
      },
      {
        speaker: 'Mira',
        text: `Listen to it sing! And look \u2014 the readout has lit up: ${world.code.join(' \u00b7 ')}. The moon-code!`,
        mood: 'wonder',
      },
      {
        speaker: 'Mira',
        text: 'Now the old key, and the little dial in the drawer.',
        mood: 'happy',
      },
    ]);
    return;
  }

  if (itemId === 'key' && hotspotId === 'drawer') {
    if (!flags.drawerUnlocked) {
      flags.drawerUnlocked = true;
      world.removeItem('key');
      audio.unlockDrawer();
      if (flags.machineFixed) {
        win(world, dialogue, audio);
      } else {
        dialogue.say([
          {
            speaker: 'Narrator',
            text: 'The old key turns with a soft brass click. The lower drawer slides open, and a little moon-dial glows inside.',
            mood: 'calm',
          },
          {
            speaker: 'Mira',
            text: 'Three rings, and a code I do not know yet. The engine must have the answer. Brass heart first, then the moon.',
            mood: 'wonder',
          },
        ]);
      }
      return;
    }
    if (flags.machineFixed) {
      win(world, dialogue, audio);
    } else {
      speak(dialogue, 'Mira', 'The drawer is already open. The moon-dial is still waiting for the engine\u2019s code.', 'calm');
    }
    return;
  }

  if (itemId === 'gear' && hotspotId === 'drawer') {
    audio.error();
    speak(dialogue, 'Mira', 'The gear is far too big for that little keyhole. It belongs in the engine\u2019s empty socket.', 'worried');
    return;
  }

  if (itemId === 'key' && hotspotId === 'machine') {
    audio.error();
    speak(dialogue, 'Mira', 'The key is too delicate for the engine. The socket wants a gear with real teeth.', 'worried');
    return;
  }

  audio.error();
  wrongItem(dialogue, itemId, hotspotId);
}
