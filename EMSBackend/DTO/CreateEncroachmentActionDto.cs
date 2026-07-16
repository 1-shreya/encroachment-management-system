namespace EMSBackend.DTO
{
    public class CreateEncroachmentActionDto
    {
        public long EncroachmentId { get; set; }

        public long ShiftId { get; set; }

        public DateTime ActionDate { get; set; }

        public string ActionTaken { get; set; }

        public string? Remarks { get; set; }

        public string Status { get; set; }
    }
}