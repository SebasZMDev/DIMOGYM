using GymFitManager.BL.BC;
using GymFitManager.BL.BE;
using GymFitManager.DL.DALC;

namespace GymFitManager.PL.WEB.Models
{
    public class SocioModel
    {
        private SocioBC SocioBC = new SocioBC();
        public int RegistarSocio(RegistroCompletoDTO dto)
        {
            return SocioBC.RegistarSocio(dto);
        }
        public int Insertar(SocioBE socio)
        {
            return SocioBC.Insertar(socio);
        }
        public List<SocioBE> Listar()
        {
            return SocioBC.Listar();
        }
        public SocioBE Obtener(int idSocio)
        {
            return SocioBC.Obtener(idSocio);
        }
        public bool Actualizar(SocioBE socio)
        {
            return SocioBC.Actualizar(socio);
        }
        public bool Eliminar(int idSocio)
        {
            return SocioBC.Eliminar(idSocio);
        }
    }
}
