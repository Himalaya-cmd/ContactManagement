package com.project.project1.controller;

import com.project.project1.model.Contact;
import com.project.project1.service.ContactService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/contacts")
public class ContactController {

    private final ContactService service;

    public ContactController(ContactService service) {
        this.service = service;
    }

    // POST /contacts
    @PostMapping(consumes ="application/json")
    public Contact createContact(@RequestBody Contact contact) {
        return service.addContact(contact);
    }

    // GET /contacts
    @GetMapping
    public List<Contact> getContacts() {
        return service.getAllContacts();
    }

    // PUT /contacts/{id}
    @PutMapping("/{id}")
    public Contact updateContact(@PathVariable int id,
                                 @RequestBody Contact contact) {
        return service.updateContact(id, contact);
    }

    // DELETE /contacts/{id}
    @DeleteMapping("/{id}")
    public String deleteContact(@PathVariable int id) {
        return service.deleteContact(id);
    }
}
