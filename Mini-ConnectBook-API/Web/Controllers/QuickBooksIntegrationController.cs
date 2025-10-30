using Microsoft.AspNetCore.Mvc;
using Application.Services;
using Application.DTOs;

namespace Web.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class QuickBooksIntegrationController : ControllerBase
    {
        private readonly QuickBooksIntegrationService _integrationService;
        private readonly MarketplaceService _marketplaceService;

        public QuickBooksIntegrationController(
            QuickBooksIntegrationService integrationService,
            MarketplaceService marketplaceService)
        {
            _integrationService = integrationService;
            _marketplaceService = marketplaceService;
        }

        [HttpPost("export")]
        public async Task<IActionResult> ExportToQuickBooks()
        {
            var marketplaceData = await _marketplaceService.GetAllAsync();

            var package = new QuickBooksPackageDto
            {
                ExportDate = DateTime.UtcNow,
                TotalSales = marketplaceData.Sum(x => x.TotalSales),
                TotalFees = marketplaceData.Sum(x => x.TotalFees),
                NetRevenue = marketplaceData.Sum(x => x.NetRevenue)
            };

            var success = await _integrationService.SendToQuickBooksAsync(package);

            if (success)
                return Ok(new { message = "Data successfully sent to QuickBooksMock." });
            else
                return StatusCode(500, new { message = "Failed to send data to QuickBooksMock." });
        }
    }
}
