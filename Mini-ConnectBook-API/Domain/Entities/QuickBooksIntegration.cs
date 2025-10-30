namespace Domain.Entities
{
    public class QuickBooksIntegration
    {
        public int Id { get; set; }
        public DateTime ExportDate { get; set; }
        public string Status { get; set; } = "Pending";
        public int MarketplaceDataId { get; set; }
        public string? Notes { get; set; }
    }
}
