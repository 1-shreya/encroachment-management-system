namespace EMSBackend.DTO
{
    public class ApprovalDto
    {
        public long EncroachmentId { get; set; }

        public string Status { get; set; }

        public string? RejectReason { get; set; }
    }
}