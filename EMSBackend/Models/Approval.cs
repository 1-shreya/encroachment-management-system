namespace EMSBackend.Models
{
    public class Approval
    {
        public long Id { get; set; }

        public long EncroachmentId { get; set; }

        public string Status { get; set; }

        public string? RejectReason { get; set; }

        public DateTime ActionDate { get; set; }
    }
}