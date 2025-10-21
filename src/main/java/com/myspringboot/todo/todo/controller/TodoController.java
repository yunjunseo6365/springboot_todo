package com.myspringboot.todo.todo.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class TodoController {
    @GetMapping("/todo/")
    public String todoPage() {
        System.out.println("todo");

        return "todo";
    }
}