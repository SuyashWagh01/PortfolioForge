package com.portfolioforge.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderResponse {
    private String orderId;
    private int amount; // in paise (e.g. 50000 for 500 INR)
    private String currency;
}
