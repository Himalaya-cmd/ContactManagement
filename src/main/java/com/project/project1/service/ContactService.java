package com.project.project1.service;

import com.project.project1.model.Contact;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ContactService {

    private List<Contact> contacts = new ArrayList<>();
    private int currentId = 1;

    // CREATE
    public Contact addContact(Contact contact) {
        contact.setId(currentId++);
        contacts.add(contact);
        return contact;
    }

    // READ
    public List<Contact> getAllContacts() {
        return contacts;
    }

    // UPDATE
    public Contact updateContact(int id, Contact updatedContact) {
        for (Contact c : contacts) {
            if (c.getId() == id) {
                c.setName(updatedContact.getName());
                c.setPhone(updatedContact.getPhone());
                return c;
            }
        }
        return null;
    }

    // DELETE
    public String deleteContact(int id) {
        contacts.removeIf(c -> c.getId() == id);
        return "Contact deleted successfully";
    }
}
