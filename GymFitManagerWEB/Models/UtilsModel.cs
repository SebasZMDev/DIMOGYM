using GymFitManager.BL.BC;
using GymFitManager.BL.BE;

namespace GymFitManager.PL.WEB.Models
{
    public class UtilsModel
    {
        private UtilsBC UtilsBC = new UtilsBC();
        public List<TipoDocumentoBE> ListarTiposDocumento()
        {
            return UtilsBC.ListarTiposDocumento();
        }
        public List<SexoBE> ListarSexo()
        {
            return UtilsBC.ListarSexo();
        }
        public List<MetodoPagoBE> ListarMetodoPago()
        {
            return UtilsBC.ListarMetodoPago();
        }
        public List<MembresiaBE> ListarMembresias()
        {
            return UtilsBC.ListarMembresias();
        }
    }
}
