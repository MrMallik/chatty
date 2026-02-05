# Chatty

Chatty is a AI assitant with context.

Chat with it, code with it or invite it to your discord server.

Chatty aims to be an ai assistant waiting on standby to help your achieve your tasks depending on the role you want it to play.

## Roles

Before you start you will have to select a role chatty will play. Chatty comes in different forms - web-based chat assistant, IDE-based extension for coding or a simple discord bot which waits on standby for summarizing texts, send gifs and make your discord server interesting.

- Chat: Talk to chatty anytime or ask it anything. It will help you find your answers or have a interesting conversation.

- Code: Bring chatty to write code with you or build software. It will integrate with your IDE and help your write software with the human-review based model.

- Discord Bot



## Planned Release

1. First we are going to work on building the web based chatty where user can talk to chatty (should be available at [here](chatty.pritabrata.com))
2. TODO: Architecture planning for chatty as a coding AI agent
3. TODO: Architecture planning for chatty as a discord bot


## Implementation Notes
- Have a unified response format interface for all the models
- Have a middle ware to handle the context or prompt injection such that all the models can provide consistent input to the user queries
- We might also have to remember what activity the user has been doing so far when the model changes so that context is not lost
- Chatty will support chatting upto a given limit (rate limiting later on)
- Chatty will support BYOK