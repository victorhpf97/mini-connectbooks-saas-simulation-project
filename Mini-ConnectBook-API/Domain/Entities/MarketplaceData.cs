namespace Domain.Entities
{
    public class MarketplaceData
    {
        public int Id { get; set; }
        public string MarketplaceName { get; set; } = string.Empty;
        public decimal TotalSales { get; set; }
        public decimal TotalFees { get; set; }
        public decimal NetRevenue { get; set; }
        public DateTime SyncDate { get; set; }
    }
}