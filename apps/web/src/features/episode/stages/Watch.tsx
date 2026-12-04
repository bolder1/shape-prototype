'use client';
// Watch and Finish-the-story: the lesson's animated scene in a video player.
// "watch" plays the whole scene. "gap" replays part of it, pauses at the gap and asks what happens next,
// then plays the rest so the learner sees the outcome of the right call.
import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowCounterClockwiseIcon, CornersInIcon, CornersOutIcon, DeviceRotateIcon, PauseIcon, PlayIcon } from '@phosphor-icons/react/ssr';
import { cx } from '@/utils/cx';
import type { Episode } from '@shape/content/episode';
import { springs } from '@shape/ui';
import { Button } from '@/components/base/buttons/button';
import { useClock } from '@/hooks/use-clock';
import { Choice, NibSays, StageTitle, choiceState } from '../kit';
import dynamic from 'next/dynamic';
/** Shown for the moment it takes to fetch this lesson's code. */
const Loading = () => <div className="size-full animate-pulse bg-secondary" aria-busy="true" />;
const DoubleDiamondScene = dynamic(() => import('../scenes/DoubleDiamond').then(m => m.DoubleDiamondScene), { loading: Loading });
const ProblemSolutionScene = dynamic(() => import('../scenes/ProblemSolution').then(m => m.ProblemSolutionScene), { loading: Loading });
const DesignThinkingScene = dynamic(() => import('../scenes/DesignThinking').then(m => m.DesignThinkingScene), { loading: Loading });
const ProductTeamScene = dynamic(() => import('../scenes/ProductTeam').then(m => m.ProductTeamScene), { loading: Loading });
const GestaltScene = dynamic(() => import('../scenes/Gestalt').then(m => m.GestaltScene), { loading: Loading });
const HierarchyScene = dynamic(() => import('../scenes/Hierarchy').then(m => m.HierarchyScene), { loading: Loading });
const UxLawsScene = dynamic(() => import('../scenes/UxLaws').then(m => m.UxLawsScene), { loading: Loading });
const CognitiveLoadScene = dynamic(() => import('../scenes/CognitiveLoad').then(m => m.CognitiveLoadScene), { loading: Loading });
const ExploreCheckScene = dynamic(() => import('../scenes/ExploreCheck').then(m => m.ExploreCheckScene), { loading: Loading });
const QualQuantScene = dynamic(() => import('../scenes/QualQuant').then(m => m.QualQuantScene), { loading: Loading });
const ResearchQuestionScene = dynamic(() => import('../scenes/ResearchQuestion').then(m => m.ResearchQuestionScene), { loading: Loading });
const BiasScene = dynamic(() => import('../scenes/Bias').then(m => m.BiasScene), { loading: Loading });
const MentalModelsScene = dynamic(() => import('../scenes/MentalModels').then(m => m.MentalModelsScene), { loading: Loading });
const CardSortScene = dynamic(() => import('../scenes/CardSort').then(m => m.CardSortScene), { loading: Loading });
const NavPatternsScene = dynamic(() => import('../scenes/NavPatterns').then(m => m.NavPatternsScene), { loading: Loading });
const SitemapScene = dynamic(() => import('../scenes/Sitemap').then(m => m.SitemapScene), { loading: Loading });
const SpacingScaleScene = dynamic(() => import('../scenes/SpacingScale').then(m => m.SpacingScaleScene), { loading: Loading });
const ResponsiveGridScene = dynamic(() => import('../scenes/ResponsiveGrid').then(m => m.ResponsiveGridScene), { loading: Loading });
const WhitespaceScene = dynamic(() => import('../scenes/Whitespace').then(m => m.WhitespaceScene), { loading: Loading });
const AlignmentScene = dynamic(() => import('../scenes/Alignment').then(m => m.AlignmentScene), { loading: Loading });
const ClearCleverScene = dynamic(() => import('../scenes/ClearClever').then(m => m.ClearCleverScene), { loading: Loading });
const ButtonLabelsScene = dynamic(() => import('../scenes/ButtonLabels').then(m => m.ButtonLabelsScene), { loading: Loading });
const ErrorMessagesScene = dynamic(() => import('../scenes/ErrorMessages').then(m => m.ErrorMessagesScene), { loading: Loading });
const EmptyStatesScene = dynamic(() => import('../scenes/EmptyStates').then(m => m.EmptyStatesScene), { loading: Loading });
const OutcomeOutputScene = dynamic(() => import('../scenes/OutcomeOutput').then(m => m.OutcomeOutputScene), { loading: Loading });
const OpportunityTreeScene = dynamic(() => import('../scenes/OpportunityTree').then(m => m.OpportunityTreeScene), { loading: Loading });
const PrioritizationScene = dynamic(() => import('../scenes/Prioritization').then(m => m.PrioritizationScene), { loading: Loading });
const ScriptShapeScene = dynamic(() => import('../scenes/ScriptShape').then(m => m.ScriptShapeScene), { loading: Loading });
const ProbingScene = dynamic(() => import('../scenes/Probing').then(m => m.ProbingScene), { loading: Loading });
const JobsScene = dynamic(() => import('../scenes/Jobs').then(m => m.JobsScene), { loading: Loading });
const ContextVisitScene = dynamic(() => import('../scenes/ContextVisit').then(m => m.ContextVisitScene), { loading: Loading });
const TypeAnatomyScene = dynamic(() => import('../scenes/TypeAnatomy').then(m => m.TypeAnatomyScene), { loading: Loading });
const TypeScaleScene = dynamic(() => import('../scenes/TypeScale').then(m => m.TypeScaleScene), { loading: Loading });
const FontPairingScene = dynamic(() => import('../scenes/FontPairing').then(m => m.FontPairingScene), { loading: Loading });
const MeasureScene = dynamic(() => import('../scenes/Measure').then(m => m.MeasureScene), { loading: Loading });
const ColourModelsScene = dynamic(() => import('../scenes/ColourModels').then(m => m.ColourModelsScene), { loading: Loading });
const PaletteBuildScene = dynamic(() => import('../scenes/PaletteBuild').then(m => m.PaletteBuildScene), { loading: Loading });
const SemanticColourScene = dynamic(() => import('../scenes/SemanticColour').then(m => m.SemanticColourScene), { loading: Loading });
const ContrastDarkScene = dynamic(() => import('../scenes/ContrastDark').then(m => m.ContrastDarkScene), { loading: Loading });
const AtomicScene = dynamic(() => import('../scenes/Atomic').then(m => m.AtomicScene), { loading: Loading });
const TokensScene = dynamic(() => import('../scenes/Tokens').then(m => m.TokensScene), { loading: Loading });
const InconsistencyScene = dynamic(() => import('../scenes/Inconsistency').then(m => m.InconsistencyScene), { loading: Loading });
const FidelityScene = dynamic(() => import('../scenes/Fidelity').then(m => m.FidelityScene), { loading: Loading });
const QuestionProtoScene = dynamic(() => import('../scenes/QuestionProto').then(m => m.QuestionProtoScene), { loading: Loading });
const ProtoLinksScene = dynamic(() => import('../scenes/ProtoLinks').then(m => m.ProtoLinksScene), { loading: Loading });
const SpectrumScene = dynamic(() => import('../scenes/Spectrum').then(m => m.SpectrumScene), { loading: Loading });
const PourScene = dynamic(() => import('../scenes/Pour').then(m => m.PourScene), { loading: Loading });
const ColourBlindScene = dynamic(() => import('../scenes/ColourBlind').then(m => m.ColourBlindScene), { loading: Loading });
const TargetsScene = dynamic(() => import('../scenes/Targets').then(m => m.TargetsScene), { loading: Loading });
const FunnelScene = dynamic(() => import('../scenes/Funnel').then(m => m.FunnelScene), { loading: Loading });
const AhaScene = dynamic(() => import('../scenes/Aha').then(m => m.AhaScene), { loading: Loading });
const FoggScene = dynamic(() => import('../scenes/Fogg').then(m => m.FoggScene), { loading: Loading });
const DarkPatternsScene = dynamic(() => import('../scenes/DarkPatterns').then(m => m.DarkPatternsScene), { loading: Loading });
const BrandLayersScene = dynamic(() => import('../scenes/BrandLayers').then(m => m.BrandLayersScene), { loading: Loading });
const PositioningScene = dynamic(() => import('../scenes/Positioning').then(m => m.PositioningScene), { loading: Loading });
const MoodboardScene = dynamic(() => import('../scenes/Moodboard').then(m => m.MoodboardScene), { loading: Loading });
const BusinessModelsScene = dynamic(() => import('../scenes/BusinessModels').then(m => m.BusinessModelsScene), { loading: Loading });
const UnitEconomicsScene = dynamic(() => import('../scenes/UnitEconomics').then(m => m.UnitEconomicsScene), { loading: Loading });
const BuyingJourneyScene = dynamic(() => import('../scenes/BuyingJourney').then(m => m.BuyingJourneyScene), { loading: Loading });
const DomTreeScene = dynamic(() => import('../scenes/DomTree').then(m => m.DomTreeScene), { loading: Loading });
const BoxModelScene = dynamic(() => import('../scenes/BoxModel').then(m => m.BoxModelScene), { loading: Loading });
const FrontendBuildScene = dynamic(() => import('../scenes/FrontendBuild').then(m => m.FrontendBuildScene), { loading: Loading });
const CaseStudyScene = dynamic(() => import('../scenes/CaseStudy').then(m => m.CaseStudyScene), { loading: Loading });
const PortfolioCritScene = dynamic(() => import('../scenes/PortfolioCrit').then(m => m.PortfolioCritScene), { loading: Loading });
const WhiteboardScene = dynamic(() => import('../scenes/Whiteboard').then(m => m.WhiteboardScene), { loading: Loading });
const HappyPathScene = dynamic(() => import('../scenes/HappyPath').then(m => m.HappyPathScene), { loading: Loading });
const FewerStepsScene = dynamic(() => import('../scenes/FewerSteps').then(m => m.FewerStepsScene), { loading: Loading });
const UiStatesScene = dynamic(() => import('../scenes/UiStates').then(m => m.UiStatesScene), { loading: Loading });
const TasteReasonScene = dynamic(() => import('../scenes/TasteReason').then(m => m.TasteReasonScene), { loading: Loading });
const FeedbackFrameScene = dynamic(() => import('../scenes/FeedbackFrame').then(m => m.FeedbackFrameScene), { loading: Loading });
const ReceiveCritiqueScene = dynamic(() => import('../scenes/ReceiveCritique').then(m => m.ReceiveCritiqueScene), { loading: Loading });
const AffinityMapScene = dynamic(() => import('../scenes/AffinityMap').then(m => m.AffinityMapScene), { loading: Loading });
const ObservationInsightScene = dynamic(() => import('../scenes/ObservationInsight').then(m => m.ObservationInsightScene), { loading: Loading });
const PersonaJtbdScene = dynamic(() => import('../scenes/PersonaJtbd').then(m => m.PersonaJtbdScene), { loading: Loading });
const JourneyMapScene = dynamic(() => import('../scenes/JourneyMap').then(m => m.JourneyMapScene), { loading: Loading });
const TaskWritingScene = dynamic(() => import('../scenes/TaskWriting').then(m => m.TaskWritingScene), { loading: Loading });
const ModUnmodScene = dynamic(() => import('../scenes/ModUnmod').then(m => m.ModUnmodScene), { loading: Loading });
const SeverityScene = dynamic(() => import('../scenes/Severity').then(m => m.SeverityScene), { loading: Loading });
const HeuristicEvalScene = dynamic(() => import('../scenes/HeuristicEval').then(m => m.HeuristicEvalScene), { loading: Loading });
const StayUglyScene = dynamic(() => import('../scenes/StayUgly').then(m => m.StayUglyScene), { loading: Loading });
const WireGridScene = dynamic(() => import('../scenes/WireGrid').then(m => m.WireGridScene), { loading: Loading });
const PatternLibraryScene = dynamic(() => import('../scenes/PatternLibrary').then(m => m.PatternLibraryScene), { loading: Loading });
const FormPainScene = dynamic(() => import('../scenes/FormPain').then(m => m.FormPainScene), { loading: Loading });
const PressFeedbackScene = dynamic(() => import('../scenes/PressFeedback').then(m => m.PressFeedbackScene), { loading: Loading });
const TwoDevicesScene = dynamic(() => import('../scenes/TwoDevices').then(m => m.TwoDevicesScene), { loading: Loading });
const DirectTouchScene = dynamic(() => import('../scenes/DirectTouch').then(m => m.DirectTouchScene), { loading: Loading });
const ComponentKitScene = dynamic(() => import('../scenes/ComponentKit').then(m => m.ComponentKitScene), { loading: Loading });
const IconAuditScene = dynamic(() => import('../scenes/IconAudit').then(m => m.IconAuditScene), { loading: Loading });
const ImageChoiceScene = dynamic(() => import('../scenes/ImageChoice').then(m => m.ImageChoiceScene), { loading: Loading });
const TableTidyScene = dynamic(() => import('../scenes/TableTidy').then(m => m.TableTidyScene), { loading: Loading });
const TokenTiersScene = dynamic(() => import('../scenes/TokenTiers').then(m => m.TokenTiersScene), { loading: Loading });
const ModeSwapScene = dynamic(() => import('../scenes/ModeSwap').then(m => m.ModeSwapScene), { loading: Loading });
const TokenNamesScene = dynamic(() => import('../scenes/TokenNames').then(m => m.TokenNamesScene), { loading: Loading });
const PropSprawlScene = dynamic(() => import('../scenes/PropSprawl').then(m => m.PropSprawlScene), { loading: Loading });
const VariantExplosionScene = dynamic(() => import('../scenes/VariantExplosion').then(m => m.VariantExplosionScene), { loading: Loading });
const DocPageScene = dynamic(() => import('../scenes/DocPage').then(m => m.DocPageScene), { loading: Loading });
const EaseCurvesScene = dynamic(() => import('../scenes/EaseCurves').then(m => m.EaseCurvesScene), { loading: Loading });
const MotionTimingScene = dynamic(() => import('../scenes/MotionTiming').then(m => m.MotionTimingScene), { loading: Loading });
const MotionMeaningScene = dynamic(() => import('../scenes/MotionMeaning').then(m => m.MotionMeaningScene), { loading: Loading });
const ReducedMotionScene = dynamic(() => import('../scenes/ReducedMotion').then(m => m.ReducedMotionScene), { loading: Loading });
const MicroAnatomyScene = dynamic(() => import('../scenes/MicroAnatomy').then(m => m.MicroAnatomyScene), { loading: Loading });
const DelightCheckScene = dynamic(() => import('../scenes/DelightCheck').then(m => m.DelightCheckScene), { loading: Loading });
const VoiceToneScene = dynamic(() => import('../scenes/VoiceTone').then(m => m.VoiceToneScene), { loading: Loading });
const ContentFirstScene = dynamic(() => import('../scenes/ContentFirst').then(m => m.ContentFirstScene), { loading: Loading });
const LocReadyScene = dynamic(() => import('../scenes/LocReady').then(m => m.LocReadyScene), { loading: Loading });
const KeyboardFlowScene = dynamic(() => import('../scenes/KeyboardFlow').then(m => m.KeyboardFlowScene), { loading: Loading });
const SrSemanticsScene = dynamic(() => import('../scenes/SrSemantics').then(m => m.SrSemanticsScene), { loading: Loading });
const FormErrorsScene = dynamic(() => import('../scenes/FormErrors').then(m => m.FormErrorsScene), { loading: Loading });
const CognitiveA11yScene = dynamic(() => import('../scenes/CognitiveA11y').then(m => m.CognitiveA11yScene), { loading: Loading });
const VisionNarrativeScene = dynamic(() => import('../scenes/VisionNarrative').then(m => m.VisionNarrativeScene), { loading: Loading });
const RoadmapHorizonsScene = dynamic(() => import('../scenes/RoadmapHorizons').then(m => m.RoadmapHorizonsScene), { loading: Loading });
const RivalRingsScene = dynamic(() => import('../scenes/RivalRings').then(m => m.RivalRingsScene), { loading: Loading });
const MetricTreeScene = dynamic(() => import('../scenes/MetricTree').then(m => m.MetricTreeScene), { loading: Loading });
const HeartGoalsScene = dynamic(() => import('../scenes/HeartGoals').then(m => m.HeartGoalsScene), { loading: Loading });
const CohortTriangleScene = dynamic(() => import('../scenes/CohortTriangle').then(m => m.CohortTriangleScene), { loading: Loading });
const TrackPlanScene = dynamic(() => import('../scenes/TrackPlan').then(m => m.TrackPlanScene), { loading: Loading });
const JustInTimeScene = dynamic(() => import('../scenes/JustInTime').then(m => m.JustInTimeScene), { loading: Loading });
const EmptyActivateScene = dynamic(() => import('../scenes/EmptyActivate').then(m => m.EmptyActivateScene), { loading: Loading });
const UpgradeMomentScene = dynamic(() => import('../scenes/UpgradeMoment').then(m => m.UpgradeMomentScene), { loading: Loading });
const HypothesisShapeScene = dynamic(() => import('../scenes/HypothesisShape').then(m => m.HypothesisShapeScene), { loading: Loading });
const SampleSizeScene = dynamic(() => import('../scenes/SampleSize').then(m => m.SampleSizeScene), { loading: Loading });
const PeekTrapScene = dynamic(() => import('../scenes/PeekTrap').then(m => m.PeekTrapScene), { loading: Loading });
const LogoProcessScene = dynamic(() => import('../scenes/LogoProcess').then(m => m.LogoProcessScene), { loading: Loading });
const BrandPaletteScene = dynamic(() => import('../scenes/BrandPalette').then(m => m.BrandPaletteScene), { loading: Loading });
const BrandGuideScene = dynamic(() => import('../scenes/BrandGuide').then(m => m.BrandGuideScene), { loading: Loading });
const LandingAnatomyScene = dynamic(() => import('../scenes/LandingAnatomy').then(m => m.LandingAnatomyScene), { loading: Loading });
const ConversionCopyScene = dynamic(() => import('../scenes/ConversionCopy').then(m => m.ConversionCopyScene), { loading: Loading });
const CampaignCutScene = dynamic(() => import('../scenes/CampaignCut').then(m => m.CampaignCutScene), { loading: Loading });
const SeoReadScene = dynamic(() => import('../scenes/SeoRead').then(m => m.SeoReadScene), { loading: Loading });
const StorySpineScene = dynamic(() => import('../scenes/StorySpine').then(m => m.StorySpineScene), { loading: Loading });
const ObjectionRoomScene = dynamic(() => import('../scenes/ObjectionRoom').then(m => m.ObjectionRoomScene), { loading: Loading });
const BlufEmailScene = dynamic(() => import('../scenes/BlufEmail').then(m => m.BlufEmailScene), { loading: Loading });
const DemoTourScene = dynamic(() => import('../scenes/DemoTour').then(m => m.DemoTourScene), { loading: Loading });
const PricingPageScene = dynamic(() => import('../scenes/PricingPage').then(m => m.PricingPageScene), { loading: Loading });
const CsLoopScene = dynamic(() => import('../scenes/CsLoop').then(m => m.CsLoopScene), { loading: Loading });
const SpecHandoffScene = dynamic(() => import('../scenes/SpecHandoff').then(m => m.SpecHandoffScene), { loading: Loading });
const DesignQaScene = dynamic(() => import('../scenes/DesignQa').then(m => m.DesignQaScene), { loading: Loading });
const TokenPipelineScene = dynamic(() => import('../scenes/TokenPipeline').then(m => m.TokenPipelineScene), { loading: Loading });
const AiWorkflowScene = dynamic(() => import('../scenes/AiWorkflow').then(m => m.AiWorkflowScene), { loading: Loading });
const BillScanScene = dynamic(() => import('../scenes/BillScan').then(m => m.BillScanScene), { loading: Loading });
const PromptEvalsScene = dynamic(() => import('../scenes/PromptEvals').then(m => m.PromptEvalsScene), { loading: Loading });
const SprintCadenceScene = dynamic(() => import('../scenes/SprintCadence').then(m => m.SprintCadenceScene), { loading: Loading });
const WorkshopRoomScene = dynamic(() => import('../scenes/WorkshopRoom').then(m => m.WorkshopRoomScene), { loading: Loading });
const SprintWeekScene = dynamic(() => import('../scenes/SprintWeek').then(m => m.SprintWeekScene), { loading: Loading });
const TradeoffMatrixScene = dynamic(() => import('../scenes/TradeoffMatrix').then(m => m.TradeoffMatrixScene), { loading: Loading });
const PrinciplePosterScene = dynamic(() => import('../scenes/PrinciplePoster').then(m => m.PrinciplePosterScene), { loading: Loading });
const RuleBreakScene = dynamic(() => import('../scenes/RuleBreak').then(m => m.RuleBreakScene), { loading: Loading });
const SurveySampleScene = dynamic(() => import('../scenes/SurveySample').then(m => m.SurveySampleScene), { loading: Loading });
const MarginBandScene = dynamic(() => import('../scenes/MarginBand').then(m => m.MarginBandScene), { loading: Loading });
const DashboardDigScene = dynamic(() => import('../scenes/DashboardDig').then(m => m.DashboardDigScene), { loading: Loading });
const SourceWeaveScene = dynamic(() => import('../scenes/SourceWeave').then(m => m.SourceWeaveScene), { loading: Loading });
const RoadmapPlanScene = dynamic(() => import('../scenes/RoadmapPlan').then(m => m.RoadmapPlanScene), { loading: Loading });
const AtomRepoScene = dynamic(() => import('../scenes/AtomRepo').then(m => m.AtomRepoScene), { loading: Loading });
const ResearchGuardrailsScene = dynamic(() => import('../scenes/ResearchGuardrails').then(m => m.ResearchGuardrailsScene), { loading: Loading });
const ServiceBlueprintScene = dynamic(() => import('../scenes/ServiceBlueprint').then(m => m.ServiceBlueprintScene), { loading: Loading });
const RoleSwimlaneScene = dynamic(() => import('../scenes/RoleSwimlane').then(m => m.RoleSwimlaneScene), { loading: Loading });
const ScaleUpScene = dynamic(() => import('../scenes/ScaleUp').then(m => m.ScaleUpScene), { loading: Loading });
const OpticalCentreScene = dynamic(() => import('../scenes/OpticalCentre').then(m => m.OpticalCentreScene), { loading: Loading });
const LightSourceScene = dynamic(() => import('../scenes/LightSource').then(m => m.LightSourceScene), { loading: Loading });
const DetailPassScene = dynamic(() => import('../scenes/DetailPass').then(m => m.DetailPassScene), { loading: Loading });
const ChartFormsScene = dynamic(() => import('../scenes/ChartForms').then(m => m.ChartFormsScene), { loading: Loading });
const ColourJobsScene = dynamic(() => import('../scenes/ColourJobs').then(m => m.ColourJobsScene), { loading: Loading });
const DecisionBoardScene = dynamic(() => import('../scenes/DecisionBoard').then(m => m.DecisionBoardScene), { loading: Loading });
const ContributionModelsScene = dynamic(() => import('../scenes/ContributionModels').then(m => m.ContributionModelsScene), { loading: Loading });
const DeprecationPathScene = dynamic(() => import('../scenes/DeprecationPath').then(m => m.DeprecationPathScene), { loading: Loading });
const AdoptionSignalsScene = dynamic(() => import('../scenes/AdoptionSignals').then(m => m.AdoptionSignalsScene), { loading: Loading });
const ThemeStackScene = dynamic(() => import('../scenes/ThemeStack').then(m => m.ThemeStackScene), { loading: Loading });
const PlatformParityScene = dynamic(() => import('../scenes/PlatformParity').then(m => m.PlatformParityScene), { loading: Loading });
const SyncLoopScene = dynamic(() => import('../scenes/SyncLoop').then(m => m.SyncLoopScene), { loading: Loading });
const LogicCartScene = dynamic(() => import('../scenes/LogicCart').then(m => m.LogicCartScene), { loading: Loading });
const ProtoLadderScene = dynamic(() => import('../scenes/ProtoLadder').then(m => m.ProtoLadderScene), { loading: Loading });
const OutputRangeScene = dynamic(() => import('../scenes/OutputRange').then(m => m.OutputRangeScene), { loading: Loading });
const ContentModelScene = dynamic(() => import('../scenes/ContentModel').then(m => m.ContentModelScene), { loading: Loading });
const ContentLifecycleScene = dynamic(() => import('../scenes/ContentLifecycle').then(m => m.ContentLifecycleScene), { loading: Loading });
const GroundedAnswerScene = dynamic(() => import('../scenes/GroundedAnswer').then(m => m.GroundedAnswerScene), { loading: Loading });
const StudySessionScene = dynamic(() => import('../scenes/StudySession').then(m => m.StudySessionScene), { loading: Loading });
const PersonaRewriteScene = dynamic(() => import('../scenes/PersonaRewrite').then(m => m.PersonaRewriteScene), { loading: Loading });
const MaturityRoadScene = dynamic(() => import('../scenes/MaturityRoad').then(m => m.MaturityRoadScene), { loading: Loading });
const MoatMapScene = dynamic(() => import('../scenes/MoatMap').then(m => m.MoatMapScene), { loading: Loading });
const BetPortfolioScene = dynamic(() => import('../scenes/BetPortfolio').then(m => m.BetPortfolioScene), { loading: Loading });
const PlatformLayersScene = dynamic(() => import('../scenes/PlatformLayers').then(m => m.PlatformLayersScene), { loading: Loading });
const PracticeLoopScene = dynamic(() => import('../scenes/PracticeLoop').then(m => m.PracticeLoopScene), { loading: Loading });
const NudgeWeekScene = dynamic(() => import('../scenes/NudgeWeek').then(m => m.NudgeWeekScene), { loading: Loading });
const StreakTrapScene = dynamic(() => import('../scenes/StreakTrap').then(m => m.StreakTrapScene), { loading: Loading });
const ViralLoopScene = dynamic(() => import('../scenes/ViralLoop').then(m => m.ViralLoopScene), { loading: Loading });
const CampaignArcScene = dynamic(() => import('../scenes/CampaignArc').then(m => m.CampaignArcScene), { loading: Loading });
const BrandSpectrumScene = dynamic(() => import('../scenes/BrandSpectrum').then(m => m.BrandSpectrumScene), { loading: Loading });
const BrandTrackerScene = dynamic(() => import('../scenes/BrandTracker').then(m => m.BrandTrackerScene), { loading: Loading });
const ImpactChainScene = dynamic(() => import('../scenes/ImpactChain').then(m => m.ImpactChainScene), { loading: Loading });
const CaseShapeScene = dynamic(() => import('../scenes/CaseShape').then(m => m.CaseShapeScene), { loading: Loading });
const StudioRateScene = dynamic(() => import('../scenes/StudioRate').then(m => m.StudioRateScene), { loading: Loading });
const StateLiftScene = dynamic(() => import('../scenes/StateLift').then(m => m.StateLiftScene), { loading: Loading });
const FrameBudgetScene = dynamic(() => import('../scenes/FrameBudget').then(m => m.FrameBudgetScene), { loading: Loading });
const AgentLoopScene = dynamic(() => import('../scenes/AgentLoop').then(m => m.AgentLoopScene), { loading: Loading });
const DebriefRoomScene = dynamic(() => import('../scenes/DebriefRoom').then(m => m.DebriefRoomScene), { loading: Loading });
const SkillWillScene = dynamic(() => import('../scenes/SkillWill').then(m => m.SkillWillScene), { loading: Loading });
const RitualWeekScene = dynamic(() => import('../scenes/RitualWeek').then(m => m.RitualWeekScene), { loading: Loading });
const WaitTimeScene = dynamic(() => import('../scenes/WaitTime').then(m => m.WaitTimeScene), { loading: Loading });
const HealthPulseScene = dynamic(() => import('../scenes/HealthPulse').then(m => m.HealthPulseScene), { loading: Loading });
const HubSpokeScene = dynamic(() => import('../scenes/HubSpoke').then(m => m.HubSpokeScene), { loading: Loading });
import { play } from '@/lib/sound';

/** One scene per episode, chosen by the episode's `scene.id`. */
const SCENES: Record<Episode['scene']['id'], React.ComponentType<{ t: number }>> = {
  'double-diamond': DoubleDiamondScene,
  'problem-solution': ProblemSolutionScene,
  'design-thinking': DesignThinkingScene,
  'product-team': ProductTeamScene,
  gestalt: GestaltScene,
  hierarchy: HierarchyScene,
  'ux-laws': UxLawsScene,
  'cognitive-load': CognitiveLoadScene,
  'explore-check': ExploreCheckScene,
  'qual-quant': QualQuantScene,
  'research-question': ResearchQuestionScene,
  bias: BiasScene,
  'mental-models': MentalModelsScene,
  'card-sort': CardSortScene,
  'nav-patterns': NavPatternsScene,
  sitemap: SitemapScene,
  'spacing-scale': SpacingScaleScene,
  'responsive-grid': ResponsiveGridScene,
  whitespace: WhitespaceScene,
  alignment: AlignmentScene,
  'clear-clever': ClearCleverScene,
  'button-labels': ButtonLabelsScene,
  'error-messages': ErrorMessagesScene,
  'empty-states': EmptyStatesScene,
  'outcome-output': OutcomeOutputScene,
  'opportunity-tree': OpportunityTreeScene,
  prioritization: PrioritizationScene,
  'script-shape': ScriptShapeScene,
  probing: ProbingScene,
  jobs: JobsScene,
  'context-visit': ContextVisitScene,
  'type-anatomy': TypeAnatomyScene,
  'type-scale': TypeScaleScene,
  'font-pairing': FontPairingScene,
  measure: MeasureScene,
  'colour-models': ColourModelsScene,
  'palette-build': PaletteBuildScene,
  'semantic-colour': SemanticColourScene,
  'contrast-dark': ContrastDarkScene,
  atomic: AtomicScene,
  tokens: TokensScene,
  inconsistency: InconsistencyScene,
  fidelity: FidelityScene,
  'question-proto': QuestionProtoScene,
  'proto-links': ProtoLinksScene,
  spectrum: SpectrumScene,
  pour: PourScene,
  'colour-blind': ColourBlindScene,
  targets: TargetsScene,
  funnel: FunnelScene,
  aha: AhaScene,
  fogg: FoggScene,
  'dark-patterns': DarkPatternsScene,
  'brand-layers': BrandLayersScene,
  positioning: PositioningScene,
  moodboard: MoodboardScene,
  'business-models': BusinessModelsScene,
  'unit-economics': UnitEconomicsScene,
  'buying-journey': BuyingJourneyScene,
  'dom-tree': DomTreeScene,
  'box-model': BoxModelScene,
  'frontend-build': FrontendBuildScene,
  'case-study': CaseStudyScene,
  'portfolio-crit': PortfolioCritScene,
  whiteboard: WhiteboardScene,
  'happy-path': HappyPathScene,
  'fewer-steps': FewerStepsScene,
  'ui-states': UiStatesScene,
  'taste-reason': TasteReasonScene,
  'feedback-frame': FeedbackFrameScene,
  'receive-critique': ReceiveCritiqueScene,
  'affinity-map': AffinityMapScene,
  'observation-insight': ObservationInsightScene,
  'persona-jtbd': PersonaJtbdScene,
  'journey-map': JourneyMapScene,
  'task-writing': TaskWritingScene,
  'mod-unmod': ModUnmodScene,
  'severity': SeverityScene,
  'heuristic-eval': HeuristicEvalScene,
  'stay-ugly': StayUglyScene,
  'wire-grid': WireGridScene,
  'pattern-library': PatternLibraryScene,
  'form-pain': FormPainScene,
  'press-feedback': PressFeedbackScene,
  'two-devices': TwoDevicesScene,
  'direct-touch': DirectTouchScene,
  'component-kit': ComponentKitScene,
  'icon-audit': IconAuditScene,
  'image-choice': ImageChoiceScene,
  'table-tidy': TableTidyScene,
  'token-tiers': TokenTiersScene,
  'mode-swap': ModeSwapScene,
  'token-names': TokenNamesScene,
  'prop-sprawl': PropSprawlScene,
  'variant-explosion': VariantExplosionScene,
  'doc-page': DocPageScene,
  'ease-curves': EaseCurvesScene,
  'motion-timing': MotionTimingScene,
  'motion-meaning': MotionMeaningScene,
  'reduced-motion': ReducedMotionScene,
  'micro-anatomy': MicroAnatomyScene,
  'delight-check': DelightCheckScene,
  'voice-tone': VoiceToneScene,
  'content-first': ContentFirstScene,
  'loc-ready': LocReadyScene,
  'keyboard-flow': KeyboardFlowScene,
  'sr-semantics': SrSemanticsScene,
  'form-errors': FormErrorsScene,
  'cognitive-a11y': CognitiveA11yScene,
  'vision-narrative': VisionNarrativeScene,
  'roadmap-horizons': RoadmapHorizonsScene,
  'rival-rings': RivalRingsScene,
  'metric-tree': MetricTreeScene,
  'heart-goals': HeartGoalsScene,
  'cohort-triangle': CohortTriangleScene,
  'track-plan': TrackPlanScene,
  'just-in-time': JustInTimeScene,
  'empty-activate': EmptyActivateScene,
  'upgrade-moment': UpgradeMomentScene,
  'hypothesis-shape': HypothesisShapeScene,
  'sample-size': SampleSizeScene,
  'peek-trap': PeekTrapScene,
  'logo-process': LogoProcessScene,
  'brand-palette': BrandPaletteScene,
  'brand-guide': BrandGuideScene,
  'landing-anatomy': LandingAnatomyScene,
  'conversion-copy': ConversionCopyScene,
  'campaign-cut': CampaignCutScene,
  'seo-read': SeoReadScene,
  'story-spine': StorySpineScene,
  'objection-room': ObjectionRoomScene,
  'bluf-email': BlufEmailScene,
  'demo-tour': DemoTourScene,
  'pricing-page': PricingPageScene,
  'cs-loop': CsLoopScene,
  'spec-handoff': SpecHandoffScene,
  'design-qa': DesignQaScene,
  'token-pipeline': TokenPipelineScene,
  'ai-workflow': AiWorkflowScene,
  'bill-scan': BillScanScene,
  'prompt-evals': PromptEvalsScene,
  'sprint-cadence': SprintCadenceScene,
  'workshop-room': WorkshopRoomScene,
  'sprint-week': SprintWeekScene,
  'tradeoff-matrix': TradeoffMatrixScene,
  'principle-poster': PrinciplePosterScene,
  'rule-break': RuleBreakScene,
  'survey-sample': SurveySampleScene,
  'margin-band': MarginBandScene,
  'dashboard-dig': DashboardDigScene,
  'source-weave': SourceWeaveScene,
  'roadmap-plan': RoadmapPlanScene,
  'atom-repo': AtomRepoScene,
  'research-guardrails': ResearchGuardrailsScene,
  'service-blueprint': ServiceBlueprintScene,
  'role-swimlane': RoleSwimlaneScene,
  'scale-up': ScaleUpScene,
  'optical-centre': OpticalCentreScene,
  'light-source': LightSourceScene,
  'detail-pass': DetailPassScene,
  'chart-forms': ChartFormsScene,
  'colour-jobs': ColourJobsScene,
  'decision-board': DecisionBoardScene,
  'contribution-models': ContributionModelsScene,
  'deprecation-path': DeprecationPathScene,
  'adoption-signals': AdoptionSignalsScene,
  'theme-stack': ThemeStackScene,
  'platform-parity': PlatformParityScene,
  'sync-loop': SyncLoopScene,
  'logic-cart': LogicCartScene,
  'proto-ladder': ProtoLadderScene,
  'output-range': OutputRangeScene,
  'content-model': ContentModelScene,
  'content-lifecycle': ContentLifecycleScene,
  'grounded-answer': GroundedAnswerScene,
  'study-session': StudySessionScene,
  'persona-rewrite': PersonaRewriteScene,
  'maturity-road': MaturityRoadScene,
  'moat-map': MoatMapScene,
  'bet-portfolio': BetPortfolioScene,
  'platform-layers': PlatformLayersScene,
  'practice-loop': PracticeLoopScene,
  'nudge-week': NudgeWeekScene,
  'streak-trap': StreakTrapScene,
  'viral-loop': ViralLoopScene,
  'campaign-arc': CampaignArcScene,
  'brand-spectrum': BrandSpectrumScene,
  'brand-tracker': BrandTrackerScene,
  'impact-chain': ImpactChainScene,
  'case-shape': CaseShapeScene,
  'studio-rate': StudioRateScene,
  'state-lift': StateLiftScene,
  'frame-budget': FrameBudgetScene,
  'agent-loop': AgentLoopScene,
  'debrief-room': DebriefRoomScene,
  'skill-will': SkillWillScene,
  'ritual-week': RitualWeekScene,
  'wait-time': WaitTimeScene,
  'health-pulse': HealthPulseScene,
  'hub-spoke': HubSpokeScene,
};

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function Watch({ episode, mode, onDone }: { episode: Episode; mode: 'watch' | 'gap'; onDone: (correct?: boolean) => void }) {
  const { scene, beats, gap } = { scene: episode.scene, beats: episode.scene.beats, gap: episode.gap };
  const Scene = SCENES[scene.id];
  const [picked, setPicked] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  // In gap mode the clock stops at the gap until the learner answers.
  const end = mode === 'gap' && !revealed ? gap.at : scene.duration;
  const { t, playing, seek, toggle, setPlaying } = useClock(end, { autoplay: false });
  const [watched, setWatched] = useState(false);

  useEffect(() => { seek(mode === 'gap' ? gap.from : 0); setPlaying(true); }, [mode, gap.from, seek, setPlaying]);
  // Remember reaching the end once, even after scrubbing back (state update during render, React's "derived state" pattern).
  if (!watched && t >= scene.duration - 0.05) setWatched(true);

  const beat = [...beats].reverse().find(b => t >= b.at) ?? beats[0];
  const atGap = mode === 'gap' && !revealed && t >= gap.at - 0.05;
  const start = mode === 'gap' ? gap.from : 0;
  // Play after the end replays this stage's part of the scene (from the story's restart point in "Finish the story"), not from 0.
  const playPause = () => { if (!playing && t >= end - 0.05) { seek(start); setPlaying(true); } else toggle(); };

  // Full screen: native where the browser allows it (with a landscape lock on phones), otherwise a CSS full-screen view
  // (iPhone Safari can't full-screen an element). The gap question lives outside the player, so the gap leaves full screen.
  const player = useRef<HTMLDivElement>(null);
  const [full, setFull] = useState(false);
  const isFull = full && !atGap;
  useEffect(() => {
    const onChange = () => { if (!document.fullscreenElement) setFull(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setFull(false); };
    document.addEventListener('fullscreenchange', onChange);
    window.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('fullscreenchange', onChange); window.removeEventListener('keydown', onKey); };
  }, []);
  useEffect(() => { if (atGap && document.fullscreenElement) document.exitFullscreen().catch(() => {}); }, [atGap]);
  const enterFull = async () => {
    setFull(true);
    try {
      await player.current?.requestFullscreen?.();
      await (screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> }).lock?.('landscape');
    } catch { /* the CSS full-screen view still works */ }
  };
  const exitFull = () => { setFull(false); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); };

  /** The current beat as a subtitle; its fade follows the scene clock. */
  const subtitle = (className: string) => {
    const k = Math.min(1, Math.max(0, (t - beat.at) / 0.4));
    return (
      <div aria-live="polite" className={cx('rounded-xl px-4 text-white shadow-sm', className)} style={{ opacity: atGap ? 0.4 : 0.35 + 0.65 * k }}>
        <p className="text-md font-bold" style={{ transform: `translateY(${(1 - k) * 6}px)` }}>{beat.title}</p>
        {beat.body && <p className={cx('text-sm text-brand-200', isFull && 'line-clamp-1')}>{beat.body}</p>}
      </div>
    );
  };

  const answer = (id: string) => { if (revealed) return; setPicked(id); };
  const lockIn = () => { play(picked === gap.correct ? 'correct' : 'wrong'); setRevealed(true); };
  const continueStory = () => setPlaying(true);

  return (
    <div className="flex flex-col gap-5">
      <StageTitle eyebrow={mode === 'watch' ? 'Watch' : 'Finish the story'}
        title={mode === 'watch' ? 'See it happen' : 'You make the call'}>
        {mode === 'watch' ? episode.hook : 'Here’s the scene again. It stops at the big decision, and you decide what the team does.'}
      </StageTitle>

      {/* the player: picture, subtitles and controls go full screen together */}
      <div ref={player} className={cx('flex flex-col gap-3', isFull && 'fixed inset-0 z-50 gap-2 bg-[#05081A] p-2 sm:p-4')}>
        <div className={cx(isFull && 'flex min-h-0 flex-1 items-center justify-center')}>
          <div className="relative overflow-hidden rounded-2xl bg-secondary shadow-lg ring-1 ring-secondary"
            style={isFull ? { width: 'min(100%, calc((100dvh - 4.5rem) * 16 / 9))' } : undefined}>
            <div className="aspect-video w-full"><Scene t={t} /></div>
            {/* in full screen the subtitles ride on the picture, like video captions, so the picture gets the height */}
            {isFull && subtitle('absolute inset-x-2 bottom-2 bg-brand-solid/85 py-1.5 backdrop-blur-sm')}
            {/* the gap: the scene freezes and asks */}
            {atGap && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 flex items-start justify-center bg-brand-950/25 p-4">
                <motion.p initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={springs.pop}
                  className="rounded-full bg-white px-4 py-1.5 text-sm font-bold tracking-wide text-brand-950 uppercase">Paused · your call</motion.p>
              </motion.div>
            )}
            {/* full screen on a phone held upright: the picture is still small, so suggest turning it */}
            {isFull && (
              <p className="pointer-events-none absolute inset-x-0 top-2 mx-auto hidden w-max items-center gap-1.5 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white portrait:flex">
                <DeviceRotateIcon className="size-4" weight="bold" />Turn your phone sideways
              </p>
            )}
          </div>
        </div>

        {/* subtitles: under the picture so they never cover the scene */}
        {!isFull && subtitle('-mt-2 min-h-[4.5rem] bg-brand-solid py-3')}

        {/* player controls */}
        <div className="flex items-center gap-3">
          <button type="button" onClick={playPause} disabled={atGap} aria-label={playing ? 'Pause' : 'Play'}
            className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-solid text-white transition hover:bg-brand-solid_hover disabled:opacity-40">
            {playing ? <PauseIcon className="size-5" weight="fill" /> : t >= end - 0.05 && !atGap ? <ArrowCounterClockwiseIcon className="size-5" weight="bold" /> : <PlayIcon className="size-5" weight="fill" />}
          </button>
          <input type="range" aria-label="Scene position" min={start} max={end} step={0.01} value={t} disabled={atGap}
            onChange={e => seek(Number(e.target.value))} className="h-1.5 min-w-0 flex-1 cursor-pointer accent-[var(--color-mint-600)]" />
          <span className={cx('shrink-0 text-right text-sm tabular-nums', isFull ? 'text-white/70' : 'text-tertiary')}>{fmt(t)} / {fmt(scene.duration)}</span>
          <button type="button" onClick={isFull ? exitFull : enterFull} disabled={atGap} aria-label={isFull ? 'Exit full screen' : 'Full screen'}
            className={cx('grid size-10 shrink-0 place-items-center rounded-xl transition disabled:opacity-40', isFull ? 'text-white hover:bg-white/10' : 'text-fg-secondary hover:bg-primary_hover')}>
            {isFull ? <CornersInIcon className="size-5" weight="bold" /> : <CornersOutIcon className="size-5" weight="bold" />}
          </button>
        </div>
      </div>
      {!isFull && <p className="-mt-2 text-xs text-tertiary sm:hidden">Small screen? Tap full screen and turn your phone sideways.</p>}

      {atGap && (
        <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={springs.gentle} className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold text-primary">{gap.prompt}</h2>
          {gap.options.map((o, i) => <Choice key={o.id} index={i} label={o.label} state={choiceState(o.id, picked, gap.correct, false)} onPress={() => answer(o.id)} />)}
          <div className="flex justify-end"><Button size="lg" isDisabled={!picked} onPress={lockIn}>Lock it in</Button></div>
        </motion.section>
      )}

      {mode === 'gap' && revealed && (
        <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={springs.gentle} className="flex flex-col gap-4">
          <div className="flex flex-col gap-3">
            {gap.options.map((o, i) => <Choice key={o.id} index={i} label={o.label} state={choiceState(o.id, picked, gap.correct, true)} onPress={() => {}} disabled />)}
          </div>
          <NibSays mood={picked === gap.correct ? 'cheer' : 'think'}>{picked === gap.correct ? 'Exactly what they did. ' : 'Here’s what the team actually did. '}{gap.explanation}</NibSays>
          <div className="flex justify-end gap-3">
            {t < scene.duration - 0.05
              ? (playing
                ? <Button size="lg" color="secondary" onPress={() => onDone(picked === gap.correct)}>Skip to the next step</Button>
                : <Button size="lg" onPress={continueStory}>See what happened</Button>)
              : <Button size="lg" onPress={() => onDone(picked === gap.correct)}>Continue</Button>}
          </div>
        </motion.section>
      )}

      {mode === 'watch' && (
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-tertiary">{watched ? 'Nice. Ready to check what stuck?' : 'Pause or scrub any time.'}</p>
          <Button size="lg" color={watched ? 'primary' : 'secondary'} onPress={() => onDone()}>{watched ? 'Continue' : 'Skip ahead'}</Button>
        </div>
      )}
    </div>
  );
}
