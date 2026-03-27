export const mergeData = (data) => {
  const rfc20Data = [];
  const rfc14Data = [];

  data.forEach((item) => {
    if (
      item.consulta_dnprcResult &&
      item.consulta_dnprcResult.lrcdnp &&
      item.consulta_dnprcResult.lrcdnp.rcdnp
    ) {
      item.consulta_dnprcResult.lrcdnp.rcdnp.forEach((rcdnp) => {
        rfc20Data.push({
          rfc: item.rfc.slice(0, 14),
          rfcfull: item.rfc,
          cudnp: item.consulta_dnprcResult.control?.cudnp,
          cucons: item.consulta_dnprcResult.control?.cucons,
          ant: rcdnp.debi.ant,
          cpt: rcdnp.debi.cpt,
          luso: rcdnp.debi.luso,
          sfc: rcdnp.debi.sfc,
          cmc: rcdnp.dt.cmc,
          nm: rcdnp.dt.nm,
          np: rcdnp.dt.np,
          dm: rcdnp.dt.locs.lous.lourb.dm,
          dp: rcdnp.dt.locs.lous.lourb.dp,
          cv: rcdnp.dt.locs.lous.lourb.dir.cv,
          nv: rcdnp.dt.locs.lous.lourb.dir.nv,
          pnp: rcdnp.dt.locs.lous.lourb.dir.pnp,
          snp: rcdnp.dt.locs.lous.lourb.dir.snp,
          tv: rcdnp.dt.locs.lous.lourb.dir.tv,
          es: rcdnp.dt.locs.lous.lourb.loint.es,
          pt: rcdnp.dt.locs.lous.lourb.loint.pt,
          pu: rcdnp.dt.locs.lous.lourb.loint.pu,
          cm: rcdnp.dt.loine.cm,
          cp: rcdnp.dt.loine.cp,
          car: rcdnp.rc.car,
          cc1: rcdnp.rc.cc1,
          cc2: rcdnp.rc.cc2,
          pc1: rcdnp.rc.pc1,
          pc2: rcdnp.rc.pc2,
        });
      });
    } else if (
      item.consulta_dnprcResult &&
      item.consulta_dnprcResult.bico &&
      item.consulta_dnprcResult.bico.lcons
    ) {
      item.consulta_dnprcResult.bico.lcons.forEach((lcons) => {
        rfc14Data.push({
          rfc: item.rfc.slice(0, 14),
          rfcfull:
            item.rfc.length == 20
              ? item.rfc
              : item.rfc +
                item.consulta_dnprcResult.bico.bi.idbi.rc.car +
                item.consulta_dnprcResult.bico.bi.idbi.rc.cc1 +
                item.consulta_dnprcResult.bico.bi.idbi.rc.cc2,
          cudnp: item.consulta_dnprcResult.control?.cudnp,
          cucons: item.consulta_dnprcResult.control?.cucons,
          lcd: lcons.lcd,
          stl: lcons.dfcons.stl,
          ldt: item.consulta_dnprcResult.bico.bi.ldt,
          ant: item.consulta_dnprcResult.bico?.bi?.debi?.ant,
          cpt: item.consulta_dnprcResult.bico?.bi?.debi?.cpt,
          luso: item.consulta_dnprcResult.bico?.bi?.debi?.luso,
          sfc: item.consulta_dnprcResult.bico.bi.debi.sfc,
          cmc: item.consulta_dnprcResult.bico.bi.dt.cmc,
          nm: item.consulta_dnprcResult.bico.bi.dt.nm,
          np: item.consulta_dnprcResult.bico.bi.dt.np,
          dm: item.consulta_dnprcResult.bico.bi.dt.locs.lous.lourb.dm,
          dp: item.consulta_dnprcResult.bico.bi.dt.locs.lous.lourb.dp,
          cv: item.consulta_dnprcResult.bico.bi.dt.locs.lous.lourb.dir.cv,
          nv: item.consulta_dnprcResult.bico.bi.dt.locs.lous.lourb.dir.nv,
          pnp: item.consulta_dnprcResult.bico.bi.dt.locs.lous.lourb.dir.pnp,
          snp: item.consulta_dnprcResult.bico.bi.dt.locs.lous.lourb.dir.snp,
          tv: item.consulta_dnprcResult.bico.bi.dt.locs.lous.lourb.dir.tv,
          cm: item.consulta_dnprcResult.bico.bi.dt.loine.cm,
          cp: item.consulta_dnprcResult.bico.bi.dt.loine.cp,
          cn: item.consulta_dnprcResult.bico.bi.idbi.cn,
          car: item.consulta_dnprcResult.bico.bi.idbi.rc.car,
          cc1: item.consulta_dnprcResult.bico.bi.idbi.rc.cc1,
          cc2: item.consulta_dnprcResult.bico.bi.idbi.rc.cc2,
          pc1: item.consulta_dnprcResult.bico.bi.idbi.rc.pc1,
          pc2: item.consulta_dnprcResult.bico.bi.idbi.rc.pc2,
          es: lcons.dt?.lourb?.loint?.es,
          pt: lcons.dt?.lourb?.loint?.pt,
          pu: lcons.dt?.lourb?.loint?.pu,
          dtip: lcons.dvcons?.dtip,
        });
      });
    }
  });

  return rfc14Data.map((rfc14Item) => {
    const matchingRfc20Items = rfc20Data.filter(
      (rfc20Item) => rfc20Item.rfc === rfc14Item.rfc
    );
    if (matchingRfc20Items.length > 0) {
      return { ...rfc14Item, rfc20Data: matchingRfc20Items };
    }
    return rfc14Item;
  });
};
