import React from "react";
import { Composition, Still } from "remotion";
import { BridgeShort, BRIDGE_FRAMES } from "./videos/bridge/Bridge";
import { RafiReference, RafiShort, RAFI_FRAMES } from "./videos/rafi/Video";
import { KitchenShort, KITCHEN_FRAMES } from "./videos/kitchen/Video";
import { KitchenThumbFB, KitchenThumbYT } from "./videos/kitchen/Thumbs";
import { SandalShort, SANDAL_FRAMES } from "./videos/sandal/Video";
import { SandalThumbFB, SandalThumbYT } from "./videos/sandal/Thumbs";
import { DorjiDemo, DORJI_FRAMES } from "./videos/dorji/Video";
import { DorjiThumbFB, DorjiThumbYT } from "./videos/dorji/Thumbs";
import { RafiThumb } from "./videos/rafi/Thumb";
import { PakhiVideo, PAKHI_FRAMES } from "./videos/pakhi/Video";
import { PakhiThumb } from "./videos/pakhi/Thumb";
import { BondhuVideo, BONDHU_FRAMES } from "./videos/bondhu/Video";
import { BondhuThumb } from "./videos/bondhu/Thumb";
import { MuriVideo, MURI_FRAMES } from "./videos/muri/Video";
import { MuriThumb } from "./videos/muri/Thumb";
import { TipuVideo, TIPU_FRAMES } from "./videos/tipu/Video";
import { TipuThumb } from "./videos/tipu/Thumb";
import { GofurVideo, GOFUR_FRAMES } from "./videos/gofur/Video";
import { GofurThumb } from "./videos/gofur/Thumb";
import { IdrisSheet1, IdrisSheet2 } from "./videos/idris/Sheet";
import { IdrisVideo, IDRIS_FRAMES } from "./videos/idris/Video";
import { BabaMaSheet1, BabaMaSheet2 } from "./videos/babama/Sheet";
import { ChokhSheet1, ChokhSheet2 } from "./videos/chokh/Sheet";
import { ChokhVideo, CHOKH_FRAMES } from "./videos/chokh/Video";
import { BabaMaVideo, BABAMA_FRAMES } from "./videos/babama/Video";
import { HumkiVideo, HUMKI_FRAMES } from "./videos/humki/Video";
import { HumkiSheet1, HumkiSheet2 } from "./videos/humki/Sheet";
import { KothaSheet1, KothaSheet2, KothaSheet3 } from "./videos/kotha/Sheet";
import { KothaVideo, KOTHA_FRAMES } from "./videos/kotha/Video";
import { JorSheet1, JorSheet2, JorSheet3 } from "./videos/jor/Sheet";
import { JorVideo, JOR_FRAMES } from "./videos/jor/Video";
import { JorThumb } from "./videos/jor/Thumb";
import { AponThumb } from "./videos/apon/Thumb";
import { AponVideo, APON_FRAMES } from "./videos/apon/Video";
import { MojaThumb } from "./videos/moja/Thumb";
import { MojaVideo, MOJA_FRAMES } from "./videos/moja/Video";
import { MojaSheet1, MojaSheet2, MojaSheet3 } from "./videos/moja/Sheet";
import { PeteVideo, PETE_FRAMES } from "./videos/pete/Video";
import { PeteSheet1, PeteSheet2, PeteSheet3 } from "./videos/pete/Sheet";
import { LineVideo, LINE_FRAMES } from "./videos/line/Video";
import { LineSheet1, LineSheet2, LineSheet3 } from "./videos/line/Sheet";
import { PacketVideo, PACKET_FRAMES } from "./videos/packet/Video";
import { PacketSheet1, PacketSheet2, PacketSheet3 } from "./videos/packet/Sheet";
import { PeteThumb } from "./videos/pete/Thumb";
import { PacketThumb } from "./videos/packet/Thumb";
import { AponSheet1, AponSheet2, AponSheet3 } from "./videos/apon/Sheet";
import { KothaThumb } from "./videos/kotha/Thumb";
import { MinuteSheet1, MinuteSheet2 } from "./videos/minute/Sheet";
import { MinuteVideo, MINUTE_FRAMES } from "./videos/minute/Video";
import { MinuteThumb } from "./videos/minute/Thumb";
import { HumkiThumb } from "./videos/humki/Thumb";
import { ChokhThumb } from "./videos/chokh/Thumb";
import { BabaMaThumb } from "./videos/babama/Thumb";
import { IdrisThumb } from "./videos/idris/Thumb";
import { NuruThumb } from "./videos/nuru/Thumb";
import { NuruVideo, NURU_FRAMES } from "./videos/nuru/Video";
import { BondhuThumbA, BondhuThumbB, BondhuThumbC } from "./videos/bondhu/ThumbVariants";

export const Root: React.FC = () => (
  <>
    <Composition id="BabaMaVideo" component={BabaMaVideo} durationInFrames={BABAMA_FRAMES} fps={60} width={1080} height={1920} />
    <Composition id="HumkiVideo" component={HumkiVideo} durationInFrames={HUMKI_FRAMES} fps={60} width={1080} height={1920} />
    <Still id="HumkiThumb" component={HumkiThumb} width={1080} height={1920} />
    <Still id="MinuteThumb" component={MinuteThumb} width={1080} height={1920} />
    <Composition id="MinuteVideo" component={MinuteVideo} durationInFrames={MINUTE_FRAMES} fps={60} width={1080} height={1920} />
    <Composition id="KothaVideo" component={KothaVideo} durationInFrames={KOTHA_FRAMES} fps={60} width={1080} height={1920} />
    <Still id="KothaThumb" component={KothaThumb} width={1080} height={1920} />
    <Composition id="JorVideo" component={JorVideo} durationInFrames={JOR_FRAMES} fps={60} width={1080} height={1920} />
    <Still id="JorThumb" component={JorThumb} width={1080} height={1920} />
    <Composition id="AponVideo" component={AponVideo} durationInFrames={APON_FRAMES} fps={60} width={1080} height={1920} />
    <Still id="AponThumb" component={AponThumb} width={1080} height={1920} />
    <Composition id="MojaVideo" component={MojaVideo} durationInFrames={MOJA_FRAMES} fps={60} width={1080} height={1920} />
    <Still id="MojaThumb" component={MojaThumb} width={1080} height={1920} />
    <Still id="MojaSheet1" component={MojaSheet1} width={1080} height={1920} />
    <Still id="MojaSheet2" component={MojaSheet2} width={1080} height={1920} />
    <Still id="MojaSheet3" component={MojaSheet3} width={1080} height={1920} />
    <Composition id="PeteVideo" component={PeteVideo} durationInFrames={PETE_FRAMES} fps={60} width={1080} height={1920} />
    <Composition id="LineVideo" component={LineVideo} durationInFrames={LINE_FRAMES} fps={60} width={1080} height={1920} />
    <Still id="LineSheet1" component={LineSheet1} width={1080} height={1920} />
    <Still id="LineSheet2" component={LineSheet2} width={1080} height={1920} />
    <Still id="LineSheet3" component={LineSheet3} width={1080} height={1920} />
    <Composition id="PacketVideo" component={PacketVideo} durationInFrames={PACKET_FRAMES} fps={60} width={1080} height={1920} />
    <Still id="PacketSheet1" component={PacketSheet1} width={1080} height={1920} />
    <Still id="PacketSheet2" component={PacketSheet2} width={1080} height={1920} />
    <Still id="PacketSheet3" component={PacketSheet3} width={1080} height={1920} />
    <Still id="PacketThumb" component={PacketThumb} width={1080} height={1920} />
    <Still id="PeteThumb" component={PeteThumb} width={1080} height={1920} />
    <Still id="PeteSheet1" component={PeteSheet1} width={1080} height={1920} />
    <Still id="PeteSheet2" component={PeteSheet2} width={1080} height={1920} />
    <Still id="PeteSheet3" component={PeteSheet3} width={1080} height={1920} />
    <Still id="AponSheet1" component={AponSheet1} width={1080} height={1920} />
    <Still id="AponSheet2" component={AponSheet2} width={1080} height={1920} />
    <Still id="AponSheet3" component={AponSheet3} width={1080} height={1920} />
    <Still id="JorSheet1" component={JorSheet1} width={1080} height={1920} />
    <Still id="JorSheet2" component={JorSheet2} width={1080} height={1920} />
    <Still id="JorSheet3" component={JorSheet3} width={1080} height={1920} />
    <Still id="KothaSheet1" component={KothaSheet1} width={1080} height={1920} />
    <Still id="KothaSheet2" component={KothaSheet2} width={1080} height={1920} />
    <Still id="KothaSheet3" component={KothaSheet3} width={1080} height={1920} />
    <Still id="MinuteSheet1" component={MinuteSheet1} width={1080} height={1920} />
    <Still id="MinuteSheet2" component={MinuteSheet2} width={1080} height={1920} />
    <Still id="HumkiSheet1" component={HumkiSheet1} width={1080} height={1920} />
    <Still id="HumkiSheet2" component={HumkiSheet2} width={1080} height={1920} />
    <Still id="ChokhThumb" component={ChokhThumb} width={1080} height={1920} />
    <Still id="BabaMaThumb" component={BabaMaThumb} width={1080} height={1920} />
    <Composition id="ChokhVideo" component={ChokhVideo} durationInFrames={CHOKH_FRAMES} fps={60} width={1080} height={1920} />
    <Still id="ChokhSheet1" component={ChokhSheet1} width={1080} height={1920} />
    <Still id="ChokhSheet2" component={ChokhSheet2} width={1080} height={1920} />
    <Still id="BabaMaSheet1" component={BabaMaSheet1} width={1080} height={1920} />
    <Still id="BabaMaSheet2" component={BabaMaSheet2} width={1080} height={1920} />
    <Still id="IdrisSheet1" component={IdrisSheet1} width={1080} height={1920} />
    <Still id="IdrisSheet2" component={IdrisSheet2} width={1080} height={1920} />
    <Composition id="IdrisVideo" component={IdrisVideo} durationInFrames={IDRIS_FRAMES} fps={60} width={1080} height={1920} />
    <Composition id="GofurVideo" component={GofurVideo} durationInFrames={GOFUR_FRAMES} fps={60} width={1080} height={1920} />
    <Composition id="PakhiVideo" component={PakhiVideo} durationInFrames={PAKHI_FRAMES} fps={60} width={1080} height={1920} />
    <Composition id="BondhuVideo" component={BondhuVideo} durationInFrames={BONDHU_FRAMES} fps={60} width={1080} height={1920} />
    <Composition id="MuriVideo" component={MuriVideo} durationInFrames={MURI_FRAMES} fps={60} width={1080} height={1920} />
    <Still id="MuriThumb" component={MuriThumb} width={1080} height={1920} />
    <Still id="IdrisThumb" component={IdrisThumb} width={1080} height={1920} />
    <Still id="GofurThumb" component={GofurThumb} width={1080} height={1920} />
    <Still id="NuruThumb" component={NuruThumb} width={1080} height={1920} />
    <Still id="TipuThumb" component={TipuThumb} width={1080} height={1920} />
    <Composition id="NuruVideo" component={NuruVideo} durationInFrames={NURU_FRAMES} fps={60} width={1080} height={1920} />
    <Composition id="TipuVideo" component={TipuVideo} durationInFrames={TIPU_FRAMES} fps={60} width={1080} height={1920} />
    <Still id="BondhuThumb" component={BondhuThumb} width={1080} height={1920} />
    <Still id="BondhuThumbA" component={BondhuThumbA} width={1080} height={1920} />
    <Still id="BondhuThumbB" component={BondhuThumbB} width={1080} height={1920} />
    <Still id="BondhuThumbC" component={BondhuThumbC} width={1080} height={1920} />
    <Still id="PakhiThumb" component={PakhiThumb} width={1080} height={1920} />
    <Composition id="DorjiDemo" component={DorjiDemo} durationInFrames={DORJI_FRAMES} fps={60} width={1080} height={1920} />
    <Still id="DorjiThumbYT" component={DorjiThumbYT} width={1080} height={1920} />
    <Still id="DorjiThumbFB" component={DorjiThumbFB} width={1080} height={1920} />
    <Composition id="BridgeShort" component={BridgeShort} durationInFrames={BRIDGE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="RafiShort" component={RafiShort} durationInFrames={RAFI_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="KitchenShort" component={KitchenShort} durationInFrames={KITCHEN_FRAMES} fps={60} width={1080} height={1920} />
    <Still id="KitchenThumbYT" component={KitchenThumbYT} width={1080} height={1920} />
    <Still id="KitchenThumbFB" component={KitchenThumbFB} width={1080} height={1920} />
    <Composition id="SandalShort" component={SandalShort} durationInFrames={SANDAL_FRAMES} fps={60} width={1080} height={1920} />
    <Composition id="SandalShortClean" component={SandalShort} durationInFrames={SANDAL_FRAMES} fps={60} width={1080} height={1920} defaultProps={{ captions: false }} />
    <Still id="SandalThumbYT" component={SandalThumbYT} width={1080} height={1920} />
    <Still id="SandalThumbFB" component={SandalThumbFB} width={1080} height={1920} />
    <Still id="RafiThumb" component={RafiThumb} width={1080} height={1920} />
    <Still id="RafiReference" component={RafiReference} width={1080} height={1920} />
  </>
);
