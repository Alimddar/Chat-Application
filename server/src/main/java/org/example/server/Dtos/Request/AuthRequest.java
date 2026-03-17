package org.example.server.Dtos.Request;

import lombok.Data;

@Data
public class AuthRequest {
    private String email;
    private String password;
}
