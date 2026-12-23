package cl.casero.migration.service;

public class UnresolvedStatisticException extends RuntimeException {

    public UnresolvedStatisticException(Long transactionId) {
        super("Cannot identify the historical statistic for transaction " + transactionId);
    }
}
