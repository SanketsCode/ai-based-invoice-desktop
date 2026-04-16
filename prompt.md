# Conversation Prompts History

This file contains a record of all requests and instructions provided during the development of the Invoice Desktop application.

---

### 1. Project Initialization & Core Features

**Prompt:**
Hey assum you are senior software engineer now we are making an software for desktop by using nextronjs https://github.com/saltyshiomix/nextron here is repo link

we are building software for invoice making here are we going depth of feature in these software list

feature -

1. Store can put information first after starting software where we can take few details ( shop name , address,contact ,GST ) and other like photo
2. after he puts his details he can see the dashboard
   - in dashboard we can show about the how much invoices is we generated , how much money we got , how much tax we got and other counts after on the same page i want to show recently create invoices now after login or putting details every page under we have the sidebar with some options like dashboard , create invoice, previous invoices, setting ( where we can update the info) , log out
3. create invoice feature

now here we are using localstorage for store information and i want design light / dark theme option

---

### 2. UI/UX Improvements & PDF/Print Functionality

**Prompt:**
Improvements.

- i want sidebar also with same theme
- here after creating any invoices i want to download it as pdf in my system also there needs to an button for printing
- in setting our appreance and securety is not workable please at least make it workable or remove it
- we can go with few loading animations while generating the pdf of invoice

---

### 3. Logic Correction (Negative Values)

**Prompt:**
in the create invoice section @[/Users/sanket/Desktop/Youtube/renderer/pages/create.tsx] here we have an small problem in item and service where we can able to minus values which is totally wrong fix that issue in whole creation of invoice

---

### 4. PDF Generation Debugging

**Prompt:**
while downloading invoice i am getting these error (Referring to "Failed to generate PDF" alert)

---

### 5. Feature Request: Multiple Templates

**Prompt:**
Hey while building invoice let store manage selecte multiple templates

---

### 6. Template Selection Implementation

**Prompt:**
here while creating invoice i want that user to select an design from multiple invoice templates so that we need to put multiple templates design

---

### 7. Bug Fixing (Syntax & Missing Imports)

**Prompt:**
@[/Users/sanket/Desktop/Youtube/renderer/components/Invoice/Templates/MinimalTemplate.tsx]@[/Users/sanket/Desktop/Youtube/renderer/pages/create.tsx] i found few errors please check
