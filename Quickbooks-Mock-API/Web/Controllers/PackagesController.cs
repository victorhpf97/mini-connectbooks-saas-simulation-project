using Application.DTOs;
using Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace Web.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PackagesController : ControllerBase
    {
        private readonly MarketplaceImportService _service;

        public PackagesController(MarketplaceImportService service)
        {
            _service = service;
        }

        // Recebe pacote do MiniConnectBooks
        [HttpPost]
        public async Task<IActionResult> Receive([FromBody] QuickBooksPackageDto dto)
        {
            if (dto == null) return BadRequest(new { message = "Invalid payload." });

            var id = await _service.ReceiveTotalAsync(dto.TotalSales, dto.TotalFees, dto.NetRevenue, DateTime.UtcNow);
            return CreatedAtAction(nameof(GetAll), new { id }, new { id, status = "Received" });
        }

        // Lista dados recebidos (para o "front do contador")
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var all = await _service.GetAllAsync();
            return Ok(all);
        }

        // Limpa a tabela (útil na demo)
        [HttpDelete("clear")]
        public async Task<IActionResult> Clear()
        {
            await _service.ClearAsync();
            return Ok(new { message = "All data cleared." });
        }
    }
}
