package in.sp.main.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/history")
public class HistoryController {

    @GetMapping
    public String getHistory() {

        return "India's Independence History 🇮🇳";
    }
}