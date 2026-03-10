package com.ecommerce.service;

import com.ecommerce.dto.payment.PaymentRequest;
import com.ecommerce.dto.payment.PaymentResponse;
import com.ecommerce.exception.BadRequestException;
import com.ecommerce.exception.ResourceNotFoundException;
import com.ecommerce.model.entity.Order;
import com.ecommerce.model.entity.Payment;
import com.ecommerce.model.enums.OrderStatus;
import com.ecommerce.model.enums.PaymentStatus;
import com.ecommerce.repository.OrderRepository;
import com.ecommerce.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Random;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;
    private final Random random = new Random();

    @Transactional
    public PaymentResponse processPayment(String email, PaymentRequest request) {
        Order order = orderRepository.findById(request.getOrderId())
                .orElseThrow(() -> new ResourceNotFoundException("Order", "id", request.getOrderId()));

        if (!order.getUser().getEmail().equals(email)) {
            throw new BadRequestException("Order does not belong to this user");
        }

        if (order.getStatus() != OrderStatus.PENDING) {
            throw new BadRequestException("Order is not in PENDING status");
        }

        // Check if payment already exists
        if (paymentRepository.findByOrderId(order.getId()).isPresent()) {
            throw new BadRequestException("Payment already exists for this order");
        }

        // Mock payment processing — 80% success rate
        boolean isSuccess = random.nextInt(100) < 80;
        String transactionId = "TXN-" + UUID.randomUUID().toString().substring(0, 12).toUpperCase();

        Payment payment = Payment.builder()
                .order(order)
                .transactionId(transactionId)
                .amount(order.getTotalAmount())
                .method(request.getMethod())
                .status(isSuccess ? PaymentStatus.SUCCESS : PaymentStatus.FAILED)
                .build();

        Payment savedPayment = paymentRepository.save(payment);

        // Update order status based on payment result
        if (isSuccess) {
            order.setStatus(OrderStatus.CONFIRMED);
            log.info("Payment successful for order: {}", order.getOrderNumber());
        } else {
            order.setStatus(OrderStatus.CANCELLED);
            log.warn("Payment failed for order: {}", order.getOrderNumber());
        }
        orderRepository.save(order);

        return mapToResponse(savedPayment);
    }

    public PaymentResponse getPaymentByOrderId(Long orderId) {
        Payment payment = paymentRepository.findByOrderId(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Payment", "orderId", orderId));
        return mapToResponse(payment);
    }

    private PaymentResponse mapToResponse(Payment payment) {
        return PaymentResponse.builder()
                .id(payment.getId())
                .orderId(payment.getOrder().getId())
                .orderNumber(payment.getOrder().getOrderNumber())
                .transactionId(payment.getTransactionId())
                .amount(payment.getAmount())
                .status(payment.getStatus().name())
                .method(payment.getMethod().name())
                .createdAt(payment.getCreatedAt())
                .build();
    }
}
