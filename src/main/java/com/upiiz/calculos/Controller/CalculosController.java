package com.upiiz.calculos.Controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class CalculosController {
    @GetMapping()
    public String calculos(){
        return "calculos";
    }
}
