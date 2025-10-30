using Application.Services;
using Domain.Entities;
using Microsoft.AspNetCore.Mvc;

namespace Web.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MarketplaceController : ControllerBase
    {
        private readonly MarketplaceService _service;

        public MarketplaceController(MarketplaceService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var data = await _service.GetAllAsync();
            return Ok(data);
        }

        [HttpPost("sync")]
        public async Task<IActionResult> SyncData()
        {
            // Simulando dados da Amazon e eBay
            var marketplaces = new List<MarketplaceData>
            {
                new() { MarketplaceName = "Amazon", TotalSales = 2000, TotalFees = 300, NetRevenue = 1700, SyncDate = DateTime.UtcNow },
                new() { MarketplaceName = "eBay", TotalSales = 1500, TotalFees = 200, NetRevenue = 1300, SyncDate = DateTime.UtcNow },
                new() { MarketplaceName = "Shopify", TotalSales = 1500, TotalFees = 200, NetRevenue = 1300, SyncDate = DateTime.UtcNow },
                new() { MarketplaceName = "TikTok", TotalSales = 1500, TotalFees = 200, NetRevenue = 1300, SyncDate = DateTime.UtcNow },
            
            };

            foreach (var m in marketplaces)
                await _service.AddAsync(m);

            return Ok(new { message = "Sync completed successfully", count = marketplaces.Count });
        }

        [HttpDelete("clear")]
        public async Task<IActionResult> Clear()
        {
            await _service.ClearDataAsync();
            return Ok(new { message = "All marketplace data cleared." });
        }
    }
}