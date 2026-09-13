package com.portfolioforge.service;

import com.portfolioforge.dto.request.PaymentVerificationRequest;
import com.portfolioforge.dto.response.OrderResponse;
import com.portfolioforge.entity.User;

public interface SubscriptionService {
    OrderResponse createOrder(User user) throws Exception;
    void verifyPaymentAndUpgradeUser(User user, PaymentVerificationRequest request) throws Exception;
}
