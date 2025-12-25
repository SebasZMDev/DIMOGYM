using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GymFitManager.BL.BE
{
    public class SocioBE
    {
        public int IdSocio { get; set; }
        public string? Nombre { get; set; }
        public string? Apellido { get; set; }
        public string? DNI { get; set; } 
        public string? Telefono { get; set; }
        public string? Celular { get; set; }
        public string? Email { get; set; }
        public DateTime FechaNacimiento { get; set; }
        public int IdMembresia { get; set; }
        public string? NombreMembresia { get; set; }
        public int IdSexo { get; set; }
        public DateTime FechaRegistro { get; set; }
        public bool Activo { get; set; }
    }

    public class RegistroCompletoDTO
    {
        public int IdSocio { get; set; }
        public string? Nombre { get; set; }
        public string? Apellido { get; set; }
        public string? DNI { get; set; }
        public string? Celular { get; set; }
        public string? Telefono { get; set; }
        public string? Email { get; set; }
        public int IdSexo { get; set; }
        public DateTime FechaNacimiento { get; set; }
        public string? ClaveHash { get; set; }
        public string? Salt { get; set; }
        public int IdMembresia { get; set; }
        public decimal Monto { get; set; }
        public string? MetodoPago { get; set; }
        public string? Comprobante { get; set; }    
    }
}
