# MVC

**Model**: responsible for access to and management of the data (for example database queries, business logic).

**View**: responsible for presenting the data to the user (HTML, templates, UI).

**Controller**: receives requests from the user, calls the Model, and returns a View.

![](../../assets/141957712a1a.png)

| Part | What to check in the code |
|---|---|
| **Model** | <ul><li>The business logic is concentrated here and not in the Controller</li><li>SQL does not appear in the View or Controller</li><li>No direct exposure of sensitive data</li></ul> |
| **View** | <ul><li>No business logic (like calculations, complicated conditions)</li><li>No calls to the database</li><li>Proper escaping to prevent XSS</li></ul> |
| **Controller** | <ul><li>Controls the flow of information only</li><li>Doesn't handle business logic (passes it to the Model)</li><li>Doesn't return HTML directly (sends to the View)</li></ul> |
