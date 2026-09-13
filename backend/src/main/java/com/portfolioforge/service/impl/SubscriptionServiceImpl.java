package com.portfolioforge.service.impl;

import com.portfolioforge.dto.request.PaymentVerificationRequest;
import com.portfolioforge.dto.response.OrderResponse;
import com.portfolioforge.entity.User;
import com.portfolioforge.repository.UserRepository;
import com.portfolioforge.service.SubscriptionService;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.Utils;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class SubscriptionServiceImpl implements SubscriptionService {

    @Value("${razorpay.key.id}")
    private String keyId;

    @Value("${razorpay.key.secret}")
    private String keySecret;

    private final UserRepository userRepository;

    public SubscriptionServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public OrderResponse createOrder(User user) throws Exception {
        RazorpayClient razorpay = new RazorpayClient(keyId, keySecret);

        // Define subscription amount (e.g. 500 INR = 50000 paise)
        int amount = 50000;
        
        JSONObject orderRequest = new JSONObject();
        orderRequest.put("amount", amount);
        orderRequest.put("currency", "INR");
        orderRequest.put("receipt", "txn_" + user.getId() + "_" + System.currentTimeMillis());

        Order order = razorpay.orders.create(orderRequest);

        return new OrderResponse(order.get("id"), amount, "INR");
    }

    @Override
    public void verifyPaymentAndUpgradeUser(User user, PaymentVerificationRequest request) throws Exception {
        JSONObject options = new JSONObject();
        options.put("razorpay_order_id", request.getRazorpayOrderId());
        options.put("razorpay_payment_id", request.getRazorpayPaymentId());
        options.put("razorpay_signature", request.getRazorpaySignature());

        boolean isValid = Utils.verifyPaymentSignature(options, keySecret);

        if (isValid) {
            user.setPremium(true);
            userRepository.save(user);
        } else {
            throw new RuntimeException("Invalid Payment Signature");
        }
    }
}
